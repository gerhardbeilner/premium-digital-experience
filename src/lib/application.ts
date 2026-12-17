import { z } from "zod";

export const applicationSchema = z.object({
  name: z.string().trim().min(2, "Bitte geben Sie Ihren Namen an.").max(150),
  email: z.string().trim().email("Bitte geben Sie eine gültige E-Mail-Adresse an.").max(254),
  phone: z.string().trim().max(50).default(""),
  desired_role: z.string().trim().min(2, "Bitte geben Sie Ihre Wunschrolle an.").max(200),
  message: z.string().trim().max(5000).default(""),
  trap: z.string().max(200).default(""),
});
export const CV_LIMIT = 5 * 1024 * 1024;

export async function validateApplication(input: unknown) {
  if (!(input instanceof FormData)) throw new Error("Ungültige Bewerbung.");
  const fields = applicationSchema.parse(Object.fromEntries(input));
  const cv = input.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > CV_LIMIT || cv.type !== "application/pdf") {
      throw new Error("Bitte laden Sie einen Lebenslauf als PDF mit höchstens 5 MB hoch.");
    }
    const header = new TextDecoder().decode(await cv.slice(0, 5).arrayBuffer());
    if (header !== "%PDF-") throw new Error("Der Lebenslauf muss eine gültige PDF-Datei sein.");
    return { ...fields, cv };
  }
  return { ...fields, cv: null };
}
