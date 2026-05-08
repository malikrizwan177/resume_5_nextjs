import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const ContactMessageSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    budget: { type: Number, required: true },
    message: { type: String, required: true, trim: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type ContactMessageDocument = InferSchemaType<typeof ContactMessageSchema>;

export const ContactMessageModel =
  (mongoose.models.ContactMessage as Model<ContactMessageDocument>) ??
  mongoose.model("ContactMessage", ContactMessageSchema);
