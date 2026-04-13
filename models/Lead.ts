import mongoose, { Schema, model, models } from "mongoose";

export interface ILead {
  name: string;
  phone: string;
  email?: string;
  procedure: string;
  preferredDate?: string;
  message?: string;
  source?: string;
  status: "new" | "contacted" | "booked" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    procedure: { type: String, required: true },
    preferredDate: { type: String },
    message: { type: String },
    source: { type: String, default: "website" },
    status: {
      type: String,
      enum: ["new", "contacted", "booked", "closed"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

export const Lead = (models.Lead as mongoose.Model<ILead>) || model<ILead>("Lead", LeadSchema);
