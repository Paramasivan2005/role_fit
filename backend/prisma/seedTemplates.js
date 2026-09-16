import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const templates = [
  {
    name: "Front End Developer",
    slug: "frontend-developer",
    description: "Professional front-end developer resume template",
    filePath: "frontend-developer.pdf",
  },
  {
    name: "iOS Developer",
    slug: "ios-developer",
    description: "Professional iOS developer resume template",
    filePath: "ios-developer.pdf",
  },
  {
    name: "Entry Level Front End Developer",
    slug: "entry-level-frontend-developer",
    description: "Resume template for entry-level front-end developers",
    filePath: "entry-level-frontend-developer.pdf",
  },
  {
    name: "JavaScript Developer",
    slug: "javascript-developer",
    description: "Professional JavaScript developer resume template",
    filePath: "javascript-developer.pdf",
  },
  {
    name: "React Front End Developer",
    slug: "react-frontend-developer",
    description: "Professional React front-end developer resume template",
    filePath: "react-frontend-developer.pdf",
  },
  {
    name: "Entry Level Front End Developer 2",
    slug: "entry-level-frontend-developer-2",
    description: "Modern entry-level front-end developer resume template",
    filePath: "entry-level-frontend-developer-2.pdf",
  },
  {
    name: "Front End Developer 2",
    slug: "frontend-developer-2",
    description: "Modern front-end developer resume template",
    filePath: "frontend-developer-2.pdf",
  },
  {
    name: "iOS Developer 2",
    slug: "ios-developer-2",
    description: "Modern iOS developer resume template",
    filePath: "ios-developer-2.pdf",
  },
  {
    name: "JavaScript Developer 2",
    slug: "javascript-developer-2",
    description: "Modern JavaScript developer resume template",
    filePath: "javascript-developer-2.pdf",
  },
  {
    name: "Junior Front End Developer",
    slug: "junior-frontend-developer",
    description: "Resume template for junior front-end developers",
    filePath: "junior-frontend-developer.pdf",
  },
  {
    name: "React Front End Developer 2",
    slug: "react-frontend-developer-2",
    description: "Modern React front-end developer resume template",
    filePath: "react-frontend-developer-2.pdf",
  },
];

async function main() {
  console.log("🌱 Seeding resume templates...");

  for (const template of templates) {
    await prisma.resumeTemplate.upsert({
      where: {
        slug: template.slug,
      },
      update: template,
      create: template,
    });
  }

  console.log(`✅ ${templates.length} resume templates seeded successfully.`);
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });