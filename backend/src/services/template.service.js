import prisma from "../config/prisma.js";
import supabase from "../config/supabase.js";
import redis from "../config/redis.js"

const TEMPLATES_CACHE_KEY = "templates:all";

export const getAllTemplates = async () => {
  // redis check 
  const cachedTemplates = await redis.get(TEMPLATES_CACHE_KEY)

  if (cachedTemplates) {
    return JSON.parse(cachedTemplates)
  }

  // redis miss fetch from db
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

  await redis.set(
    TEMPLATES_CACHE_KEY,
    JSON.stringify(templatesWithUrl),
    {
      EX: 600
    }
  );
  return templatesWithUrl;
};