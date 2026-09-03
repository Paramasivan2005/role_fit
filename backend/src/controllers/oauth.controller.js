import { verifyWebhook } from "@clerk/express/webhooks"
import prisma from "../config/prisma.js"
import logger from "../config/logger.js"

export const clerkWebhook = async (req, res) => {
    try {
        const event = await verifyWebhook(req)

        if (event.type === "user.created" || event.type === "user.updated") {

            const {
                id: clerkUserId,
                first_name,
                last_name,
                username,
                image_url,
                email_addresses,
                primary_email_address_id
            } = event.data;


            const primaryEmail = email_addresses.find((item) => item.id === primary_email_address_id);


            const email = primaryEmail?.email_address?.toLowerCase();


            if (!email) {
                return res.status(400).json({
                    message: "Primary email not found"
                })
            }
            const name = [first_name, last_name].filter(Boolean).join(" ") || username || null;


            const isEmailVerified = primaryEmail?.verification?.status === "verified"

            const userData = {
                name,
                email,
                avatarUrl: image_url,
                authProvider: "CLERK",
                providerId: clerkUserId, isEmailVerified,
            };

            const user = await prisma.user.upsert({
                where: {
                    authProvider_providerId: {
                        authProvider: "CLERK",
                        providerId: clerkUserId,
                    },
                },
                update: userData,
                create: userData,
            });

            return res.status(200).json({
                message: "Clerk user synced successfully",
                user,
            });
        }
    } catch (error) {
        logger.error("Clerk webhook error:", error);

        return res.status(400).json({
            message: "Webhook verification failed",
        });
    }
}