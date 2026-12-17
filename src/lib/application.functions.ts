import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { validateApplication } from "./application";

export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator(validateApplication)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    let cvPath: string | null = null;
    if (data.cv) {
      cvPath = `${id}/lebenslauf.pdf`;
      const { error } = await supabaseAdmin.storage.from("application-cvs").upload(cvPath, data.cv, { contentType: "application/pdf" });
      if (error) return { ok: false, message: "Der Lebenslauf konnte nicht gespeichert werden. Bitte versuchen Sie es erneut." };
    }
    const { error } = await supabaseAdmin.from("applications").insert({
      id, name: data.name, email: data.email, phone: data.phone,
      desired_role: data.desired_role, message: data.message,
      cv_path: cvPath, cv_name: data.cv?.name ?? null,
    });
    if (error) {
      if (cvPath) await supabaseAdmin.storage.from("application-cvs").remove([cvPath]);
      return { ok: false, message: "Ihre Bewerbung konnte nicht gespeichert werden. Bitte versuchen Sie es erneut." };
    }
    if (!data.trap) {
      await notifyOwner({
        subject: "Neue Bewerbung – Die IT Jobs",
        text: `Name: ${data.name}\nE-Mail: ${data.email}\nTelefon: ${data.phone || "Nicht angegeben"}\nWunschrolle: ${data.desired_role}\n\n${data.message}\n\nBewerbung: ${id}\nLebenslauf: ${data.cv ? "Privat in Lovable Cloud unter application-cvs gespeichert" : "Nicht beigefügt"}`,
        replyTo: data.email,
      }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `application-${id}` });
    }
    return { ok: true, message: "Ihre Bewerbung ist eingegangen. Vielen Dank für Ihr Interesse!" };
  });
