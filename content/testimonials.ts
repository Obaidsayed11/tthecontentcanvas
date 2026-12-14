/**
 * Client testimonials. ONLY add real quotes you have permission to publish.
 * While `placeholder: true`, the site renders the entry with a visible "Placeholder" label
 * and it is never included in structured data.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Your client's words go here — a short, specific sentence about what changed after working together.",
    name: "Client name",
    role: "Role",
    company: "Company",
    placeholder: true,
  },
  {
    quote: "A second real testimonial goes here. Keep it honest and specific; one or two lines reads best at this size.",
    name: "Client name",
    role: "Role",
    company: "Company",
    placeholder: true,
  },
];
