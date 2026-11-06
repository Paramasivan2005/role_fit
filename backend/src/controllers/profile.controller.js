import prisma from "../config/prisma.js"
import supabase from "../config/supabase.js"
import { auth } from "../config/auth.js"


const PROFILE_BUCKET = "profile-pictures";
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB 

const ALLOWED_IMAGE_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

const getAuthenticatedUser = async (req) => {
    const session = await auth.api.getSession({
        headers: req.headers,
    })
    return session?.user ?? null;
};

// GET/api/profile
export const getProfile = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Please sign in to view your profile.",
            });
        }

        const profile = await prisma.user.findUnique({
            where: { id: user.id },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                phone: true,
                location: true,
                createdAt: true,
            },
        })

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found.",
            })
        };

        return res.status(200).json({
            success: true,
            profile,
        })

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch profile.",
        });
    };
}

// PUT /api/profile
export const updateProfile = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Please sign in to update your profile.",
            });
        }

        const { name, phone, location } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name is required.",
            });
        }

        if (
            phone !== undefined &&
            phone !== null &&
            typeof phone !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Phone must be a string.",
            });
        }

        if (
            location !== undefined &&
            location !== null &&
            typeof location !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Location must be a string.",
            });
        }

        const updatedProfile = await prisma.user.update({
            where: { id: user.id },
            data: {
                name: name.trim(),
                ...(phone !== undefined && {
                    phone: phone?.trim() || null,
                }),
                ...(location !== undefined && {
                    location: location?.trim() || null,
                }),
            },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                phone: true,
                location: true,
                createdAt: true,
            },
        });

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            profile: updatedProfile,
        });
    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update profile.",
        });
    }

}

// POST /api/profile/image
// Expects multipart/form-data with a file field named "image".
export const uploadProfileImage = async (req, res) => {
    let uploadedPath = null;

    try {
        const user = await getAuthenticatedUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Please sign in to upload a profile picture.",
            });
        }

        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image.",
            });
        }

        const extension = ALLOWED_IMAGE_TYPES[file.mimetype];

        if (!extension) {
            return res.status(400).json({
                success: false,
                message: "Only JPEG, PNG, and WebP images are allowed.",
            });
        }

        if (file.size > MAX_IMAGE_SIZE) {
            return res.status(400).json({
                success: false,
                message: "Image size must not exceed 2 MB.",
            });
        }

        const uploadedFileName = `${Date.now()}.${extension}`;
        uploadedPath = `${user.id}/${uploadedFileName}`;

        const { error: uploadError } = await supabase.storage
            .from(PROFILE_BUCKET)
            .upload(uploadedPath, file.buffer, {
                contentType: file.mimetype,
                upsert: false,
            });

        if (uploadError) {
            console.error("Supabase image upload error:", uploadError);

            return res.status(500).json({
                success: false,
                message: "Unable to upload profile picture.",
            });
        }

        const { data } = supabase.storage
            .from(PROFILE_BUCKET)
            .getPublicUrl(uploadedPath);

        const imageUrl = data.publicUrl;

        const updatedProfile = await prisma.user.update({
            where: { id: user.id },
            data: { image: imageUrl },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                phone: true,
                location: true,
                createdAt: true,
            },
        });

        return res.status(200).json({
            success: true,
            message: "Profile picture updated successfully.",
            profile: updatedProfile,
        });
    } catch (error) {
        console.error("Upload profile image error:", error);

        // Remove an uploaded file if the database update failed.
        if (uploadedPath) {
            await supabase.storage
                .from(PROFILE_BUCKET)
                .remove([uploadedPath])
                .catch((cleanupError) => {
                    console.error("Image cleanup error:", cleanupError);
                });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update profile picture.",
        });
    }
}

// DELETE /api/profile
export const deleteAccount = async (req, res) => {
    try {
        // Step 1: Authenticate user
        const user = await getAuthenticatedUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Please sign in to delete your account.",
            });
        }

        // Step 2: Get user profile
        const existingUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: {
                id: true,
                image: true,
            },
        });

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User account not found.",
            });
        }

        // Step 3: Delete user account
        await prisma.user.delete({
            where: { id: user.id },
        });

        // Step 4: Remove profile image from Supabase
        if (existingUser.image) {
            try {
                const imageUrl = new URL(existingUser.image);
                const marker = `/storage/v1/object/public/${PROFILE_BUCKET}/`;
                const imageIndex = imageUrl.pathname.indexOf(marker);

                if (imageIndex !== -1) {
                    const imagePath = decodeURIComponent(
                        imageUrl.pathname.slice(imageIndex + marker.length)
                    );

                    const { error: storageError } = await supabase.storage
                        .from(PROFILE_BUCKET)
                        .remove([imagePath]);

                    if (storageError) {
                        console.error("Profile image cleanup error:", storageError);
                    }
                }
            } catch (storageError) {
                console.error("Profile image cleanup error:", storageError);
            }
        }

        return res.status(200).json({
            success: true,
            message: "Account deleted successfully.",
        });

    } catch (error) {
        console.error("Delete account error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete your account.",
        });
    }
};