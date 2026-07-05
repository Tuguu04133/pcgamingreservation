"use client";

import { useState, useTransition } from "react";
import { reservationSchema } from "@/lib/validation/schemas";
import { getPaymentLabel } from "@/lib/services/payment-service";

const packages = [
  { name: "1 цагийн бэлтгэл", amount: 12000 },
  { name: "2 цагийн тоглолт", amount: 24000 },
  { name: "4 цагийн grind сет", amount: 44000 },
];

export function ReservationForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(packages[1]);
  const [seatIds, setSeatIds] = useState<string[]>(["A-01"]);

  async function handleSubmit(formData: FormData) {
    const payload = {
      customerName: String(formData.get("customerName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      branch: String(formData.get("branch") ?? "Central Arena"),
      seatIds,
      packageName: selectedPackage.name,
      startsAt: String(formData.get("startsAt") ?? ""),
      endsAt: String(formData.get("endsAt") ?? ""),
      amount: selectedPackage.amount,
      paymentMethod: String(formData.get("paymentMethod") ?? "qpay"),
    };

    const parsed = reservationSchema.safeParse(payload);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Шалгалт амжилтгүй боллоо");
      return;
    }

    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    const result = await response.json();
    setMessage(response.ok ? `Захиалга ${result.reservation.id} баталгаажлаа. Баримт бэлэн.` : result.error ?? "Хүсэлт амжилтгүй боллоо");
  }

  return (
    <form
      className="glass"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => {
          void handleSubmit(formData);
        });
      }}
      style={{ borderRadius: 24, padding: 20, display: "grid", gap: 16 }}
    >
      <div className="grid form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <input name="customerName" placeholder="Хэрэглэгчийн нэр" className="field" />
        <input name="phone" placeholder="Утасны дугаар" className="field" />
        <input name="email" placeholder="Имэйл" className="field" />
        <input name="branch" defaultValue="Төв салбар" className="field" />
      </div>

      <div className="grid form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <input name="startsAt" type="datetime-local" className="field" />
        <input name="endsAt" type="datetime-local" className="field" />
        <select name="paymentMethod" className="field" defaultValue="qpay">
          <option value="qpay">QPay туршилт</option>
          <option value="socialpay">SocialPay туршилт</option>
          <option value="bank_transfer">Банк шилжүүлэг</option>
        </select>
        <select
          className="field"
          value={selectedPackage.name}
          onChange={(event) => {
            const next = packages.find((item) => item.name === event.target.value) ?? packages[0];
            setSelectedPackage(next);
          }}
        >
          {packages.map((item) => (
            <option key={item.name} value={item.name}>{item.name} - ₮{item.amount.toLocaleString()}</option>
          ))}
        </select>
      </div>

      <div className="glass" style={{ borderRadius: 18, padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, gap: 12, flexWrap: "wrap" }}>
          <strong>Суудлын сонголт</strong>
          <span style={{ color: "var(--muted)" }}>Сонгосон: {seatIds.join(", ")}</span>
        </div>
        <div className="seat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(70px, 1fr))", gap: 10 }}>
          {["A-01", "A-02", "A-03", "B-01", "B-02", "C-01"].map((seat) => {
            const active = seatIds.includes(seat);
            return (
              <button
                type="button"
                key={seat}
                className="field"
                onClick={() => setSeatIds(active ? seatIds.filter((value) => value !== seat) : [...seatIds, seat])}
                style={{
                  background: active ? "rgba(124,58,237,0.28)" : "rgba(255,255,255,0.03)",
                  borderColor: active ? "rgba(124,58,237,0.7)" : "rgba(255,255,255,0.08)",
                  cursor: "pointer",
                }}
              >
                {seat}
              </button>
            );
          })}
        </div>
      </div>

      <button className="primary" disabled={pending} type="submit">
        {pending ? "Баталгаажуулж байна..." : `Захиалах · ${getPaymentLabel(("qpay" as const))}`}
      </button>
      {message && <p style={{ color: "var(--muted)", margin: 0 }}>{message}</p>}

      <style>{`
        @media (max-width: 700px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }

          .seat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </form>
  );
}
