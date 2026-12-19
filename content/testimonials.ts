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
    // Real client: Sana, founder of Edutod (instagram.com/edutodofficial). Replace the quote with
    // her own words, then remove `placeholder: true`.
    quote: "Sana's words go here — one or two lines, in her own voice, about working with The Content Canvas.",
    name: "Sana",
    role: "Founder",
    company: "Edutod (@edutodofficial)",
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
