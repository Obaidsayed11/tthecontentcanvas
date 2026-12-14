import { z } from "zod";
import { services } from "@/content/services";

/** Shared by the form (client-side validation) and the API route (server-side validation). */
export const serviceOptions = [...services.map((s) => s.title), "Not sure yet"] as const;
export const budgetOptions = ["Under ₹25k", "₹25k – ₹75k", "₹75k – ₹2L", "₹2L+", "Prefer to discuss"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  business: z.string().trim().max(150).optional().or(z.literal("")),
  service: z.string({ required_error: "Choose the service you're interested in." }).trim().min(1, "Choose the service you're interested in.").max(100),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  details: z.string().trim().min(20, "A couple of sentences about the project helps (20+ characters).").max(4000),
  /** Honeypot — real people never fill this in. */
  company_site: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
