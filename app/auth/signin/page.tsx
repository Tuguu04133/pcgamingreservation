"use client";

import { useState } from "react";
import { Shell } from "@/components/Shell";
import { loginSchema } from "@/lib/validation/schemas";

export default function SignInPage() {
  const [message, setMessage] = useState("");

  return (
    <Shell>
      <section className="container" style={{ padding: "1rem 0 3rem", maxWidth: 560 }}>
        <h1 style={{ margin: "0 0 1rem" }}>Нэвтрэх</h1>
        <form
          className="glass"
          style={{ borderRadius: 24, padding: 18, display: "grid", gap: 12 }}
          action={async (formData) => {
            const payload = {
              email: String(formData.get("email") ?? ""),
              password: String(formData.get("password") ?? ""),
            };
            const parsed = loginSchema.safeParse(payload);
            setMessage(parsed.success ? "Туршилтын session бэлэн. Дараа нь auth service холбоно." : parsed.error.issues[0]?.message ?? "Буруу оролт");
          }}
        >
          <input name="email" placeholder="Имэйл" className="field" />
          <input name="password" type="password" placeholder="Нууц үг" className="field" />
          <button className="primary" type="submit">Үргэлжлүүлэх</button>
          {message && <p style={{ color: "var(--muted)" }}>{message}</p>}
        </form>
      </section>
    </Shell>
  );
}
