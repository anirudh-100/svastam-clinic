import mongoose, { Schema, model, models } from "mongoose";

export interface IChatMessage {
  role: "user" | "assistant";
  content: string;
  at: Date;
}

export interface IChatLog {
  sessionId: string;
  messages: IChatMessage[];
  contactName?: string;
  contactPhone?: string;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ChatLogSchema = new Schema<IChatLog>(
  {
    sessionId: { type: String, required: true, index: true },
    messages: [ChatMessageSchema],
    contactName: String,
    contactPhone: String,
    ip: String,
    userAgent: String,
  },
  { timestamps: true }
);

export const ChatLog =
  (models.ChatLog as mongoose.Model<IChatLog>) || model<IChatLog>("ChatLog", ChatLogSchema);
