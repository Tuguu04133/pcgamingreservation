import { Shell } from "@/components/Shell";
import { ReservationForm } from "@/components/ReservationForm";

export default function ReservePage() {
  return (
    <Shell>
      <section className="container" style={{ padding: "1rem 0 3rem" }}>
        <div style={{ marginBottom: 18 }}>
          <p style={{ color: "var(--muted)", letterSpacing: 2, textTransform: "uppercase", fontSize: 12, margin: 0 }}>Захиалга</p>
          <h1 style={{ margin: "0.5rem 0 0.75rem", fontSize: "clamp(2rem, 4vw, 3rem)" }}>Захиалга үүсгэх</h1>
          <p style={{ color: "var(--muted)", margin: 0, lineHeight: 1.7 }}>Оруулсан мэдээлэл Zod-оор шалгагдана, төлбөр нь туршилтынх бөгөөд үүссэн захиалгыг PDF болон QR-р нээж болно.</p>
        </div>
        <ReservationForm />
      </section>
    </Shell>
  );
}
