export const company = {
  brand: "Die IT Jobs",
  name: "IT-4-red. GmbH",
  careOf: "c/o Foto-Allianz",
  street: "Christoph-Probst-Weg 3",
  city: "20251 Hamburg",
  country: "Deutschland",
  court: "Amtsgericht Hamburg",
  register: "HRB 173990",
  euid: "DEK1101R.HRB173990",
  website: "dieit-jobs.com",
  email: "info@dieit-jobs.com",
} as const;

export const mailto = `mailto:${company.email}`;
export const applyMailto = `mailto:${company.email}?subject=Bewerbung`;
