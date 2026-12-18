import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// retire retours à la ligne et caractères de contrôle (anti injection d'en-têtes)
const oneLine = (value: string) =>
  value.replace(/[\r\n\u0000-\u001f]+/g, " ").trim();

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    // Honeypot : un vrai visiteur ne remplit jamais ce champ caché
    if (body?.website) {
      return NextResponse.json({ ok: true });
    }

    const name = oneLine(String(body?.name ?? ""));
    const email = oneLine(String(body?.email ?? ""));
    const subject = oneLine(String(body?.subject ?? ""));
    const message = String(body?.message ?? "").trim();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Adresse email invalide." },
        { status: 400 }
      );
    }
    if (name.length > 100 || subject.length > 150 || message.length > 5000) {
      return NextResponse.json(
        { ok: false, error: "Un des champs est trop long." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    if (!apiKey || !to) {
      console.error("Variables RESEND_API_KEY / CONTACT_TO manquantes");
      return NextResponse.json(
        { ok: false, error: "Le service d'envoi n'est pas configuré." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      // Sans domaine vérifié, on utilise l'adresse de test de Resend
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      replyTo: email, // « Répondre » écrit directement au visiteur
      subject: `[Portfolio] ${subject || `Message de ${name}`}`,
      text: `Nom : ${name}\nEmail : ${email}\nSujet : ${subject || "(aucun)"}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;">
          <h2 style="margin:0 0 16px">Nouveau message depuis ton portfolio</h2>
          <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
          <p><strong>Email :</strong> ${escapeHtml(email)}</p>
          <p><strong>Sujet :</strong> ${escapeHtml(subject || "(aucun)")}</p>
          <hr style="border:none;border-top:1px solid #e0f2fe;margin:16px 0" />
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        </div>`,
    });

    if (error) {
      console.error("Erreur Resend :", error);
      return NextResponse.json(
        { ok: false, error: "L'envoi a échoué. Réessayez dans un instant." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erreur envoi email :", error);
    return NextResponse.json(
      { ok: false, error: "L'envoi a échoué. Réessayez dans un instant." },
      { status: 500 }
    );
  }
}