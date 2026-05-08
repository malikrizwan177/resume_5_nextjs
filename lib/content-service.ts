import "server-only";
import { defaultContent } from "@/lib/default-content";
import { connectMongo, hasMongoUri } from "@/lib/mongodb";
import type { PortfolioContent } from "@/lib/types";
import { PortfolioContentModel } from "@/models/PortfolioContent";

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (!hasMongoUri()) {
    return defaultContent;
  }

  try {
    await connectMongo();
    const content = await PortfolioContentModel.findOne({ slug: "main" }).lean();

    if (!content) {
      await PortfolioContentModel.create({ slug: "main", ...defaultContent });
      return defaultContent;
    }

    return {
      hero: {
        ...defaultContent.hero,
        ...(content.hero as object),
      },
      services: content.services,
      skills: content.skills,
      experiences: content.experiences,
      projects: content.projects,
      testimonials: content.testimonials,
      contact: content.contact,
    } as PortfolioContent;
  } catch (error) {
    console.error("Failed to load portfolio content from MongoDB", error);
    return defaultContent;
  }
}

export async function savePortfolioContent(content: PortfolioContent) {
  await connectMongo();

  await PortfolioContentModel.findOneAndUpdate(
    { slug: "main" },
    { slug: "main", ...content },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
}
