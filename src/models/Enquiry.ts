import mongoose, { Schema } from "mongoose";

const EnquirySchema = new Schema(
  {
    type: {
      type: String,
      enum: ["domestic", "international"],
      default: "domestic",
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    product: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 0.01,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    requirements: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "negotiation",
        "completed",
        "rejected",
      ],
      default: "new",
    },
  },
  {
    timestamps: true,
    collection: "enquiries",
  }
);

const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model("Enquiry", EnquirySchema);

export default Enquiry;
