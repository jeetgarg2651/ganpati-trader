import { z } from "zod";

export const enquirySchema = z.object({
  type: z.enum(["domestic", "international"]),

  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100),

  company: z
    .string()
    .trim()
    .min(2, "Company name is required")
    .max(150),

  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9\s()-]{7,20}$/,
      "Enter a valid phone number"
    )
    .refine(
      (value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      },
      "Enter a valid phone number"
    ),

  email: z
    .string()
    .trim()
    .max(254)
    .email("Enter a valid email address")
    .or(z.literal(""))
    .optional(),

  product: z.enum([
    "mustard",
    "wheat",
    "maize",
    "soybean",
    "coriander",
    "chana",
    "other",
  ]),

  quantity: z
    .number()
    .min(0.01, "Quantity must be greater than zero"),

  location: z
    .string()
    .trim()
    .min(2, "Delivery location is required")
    .max(200),

  requirements: z
    .string()
    .trim()
    .max(2000)
    .optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
