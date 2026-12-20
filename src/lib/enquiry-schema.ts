import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(25).regex(/^[+\d\s()-]+$/, "Enter a valid phone number."),
  email: z.union([z.string().trim().email("Enter a valid email address.").max(255), z.literal("")]),
  service: z.string().trim().min(1, "Enter the service you need.").max(150),
  message: z.string().trim().min(1, "Tell us how we can help.").max(2000),
  trap: z.string().max(200).default(""),
});