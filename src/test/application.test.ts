// @vitest-environment node
import { describe, expect, it } from "vitest";
import { applicationSchema, validateApplication, CV_LIMIT } from "@/lib/application";

const valid = { name: "Test Bewerbung", email: "test@example.com", desired_role: "Entwicklung" };
describe("Bewerbungsformular", () => {
  it("verlangt Name, gültige E-Mail und Wunschrolle", () => {
    expect(applicationSchema.safeParse(valid).success).toBe(true);
    for (const change of [{ name: "" }, { email: "ungueltig" }, { desired_role: "" }]) {
      expect(applicationSchema.safeParse({ ...valid, ...change }).success).toBe(false);
    }
  });
  it("erlaubt Bewerbungen ohne Lebenslauf", async () => {
    const form = new FormData();
    for (const [key, value] of Object.entries(valid)) form.set(key, value);
    expect((await validateApplication(form)).cv).toBeNull();
  });
  it("akzeptiert nur PDF-Dateien bis 5 MB", async () => {
    const form = new FormData();
    for (const [key, value] of Object.entries(valid)) form.set(key, value);
    form.set("cv", new File(["%PDF-1.4"], "cv.pdf", { type: "application/pdf" }));
    expect((await validateApplication(form)).cv?.name).toBe("cv.pdf");
    form.set("cv", new File(["not a pdf"], "cv.pdf", { type: "application/pdf" }));
    await expect(validateApplication(form)).rejects.toThrow("gültige PDF");
    form.set("cv", new File([new Uint8Array(CV_LIMIT + 1)], "cv.pdf", { type: "application/pdf" }));
    await expect(validateApplication(form)).rejects.toThrow("höchstens 5 MB");
  });
});
