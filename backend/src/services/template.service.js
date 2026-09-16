import prisma from "../config/prisma.js";
import supabase from "../config/supabase.js";

export const getAllTemplates = async () => {
  const templates = await prisma.resumeTemplate.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  const templatesWithUrl = templates.map((template) => {
    const { data } = supabase.storage
      .from("resume-templates")
      .getPublicUrl(template.filePath);

    return {
      ...template,
      fileUrl: data.publicUrl,
    };
  });

  return templatesWithUrl;
};