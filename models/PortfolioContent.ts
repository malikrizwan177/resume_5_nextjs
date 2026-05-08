import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const PortfolioContentSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, default: "main" },
    hero: { type: Schema.Types.Mixed, required: true },
    services: { type: [Schema.Types.Mixed], default: [] },
    skills: { type: [Schema.Types.Mixed], default: [] },
    experiences: { type: [Schema.Types.Mixed], default: [] },
    projects: { type: [Schema.Types.Mixed], default: [] },
    testimonials: { type: [Schema.Types.Mixed], default: [] },
    contact: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type PortfolioContentDocument = InferSchemaType<typeof PortfolioContentSchema>;

export const PortfolioContentModel =
  (mongoose.models.PortfolioContent as Model<PortfolioContentDocument>) ??
  mongoose.model("PortfolioContent", PortfolioContentSchema);
