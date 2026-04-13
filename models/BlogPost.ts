import mongoose, { Schema, model, models } from "mongoose";

export interface IBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  content: string;
  author: string;
  tags: string[];
  published: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    coverImage: String,
    content: { type: String, required: true },
    author: { type: String, default: "Dr. Neeharika Goyal" },
    tags: { type: [String], default: [] },
    published: { type: Boolean, default: false, index: true },
    publishedAt: Date,
  },
  { timestamps: true }
);

export const BlogPost =
  (models.BlogPost as mongoose.Model<IBlogPost>) || model<IBlogPost>("BlogPost", BlogPostSchema);
