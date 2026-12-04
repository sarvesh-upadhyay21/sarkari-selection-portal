import mongoose, { Document, Model, Schema } from "mongoose";

export interface IJobAlertSubscriber extends Document {
  email: string;
  phone?: string;
  categories: string[];
  channels: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  plan: "free" | "annual_100";
  status: "active" | "pending_payment";
  createdAt: Date;
  updatedAt: Date;
}

const JobAlertSubscriberSchema = new Schema<IJobAlertSubscriber>(
  {
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, trim: true, default: "" },
    categories: { type: [String], default: ["Latest Jobs", "Admit Cards", "Results"] },
    channels: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: false },
      sms: { type: Boolean, default: false },
    },
    plan: { type: String, enum: ["free", "annual_100"], default: "free" },
    status: { type: String, enum: ["active", "pending_payment"], default: "active" },
  },
  { timestamps: true }
);

export const JobAlertSubscriber: Model<IJobAlertSubscriber> =
  mongoose.models.JobAlertSubscriber ||
  mongoose.model<IJobAlertSubscriber>("JobAlertSubscriber", JobAlertSubscriberSchema);

export default JobAlertSubscriber;
