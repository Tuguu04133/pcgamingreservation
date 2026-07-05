import Link from "next/link";
import { ArrowRight, BadgeCheck, Lock, MonitorPlay, ReceiptText, QrCode, Bell } from "lucide-react";
import { Shell } from "@/components/Shell";

const features = [
  { icon: MonitorPlay, title: "Тоглоомын стиль", text: "Захиалгын урсгалд зориулсан харанхуй glass UI." },
  { icon: ReceiptText, title: "Баримт + PDF", text: "Баримт үүсгээд PDF-р татах endpoint-тай." },
  { icon: QrCode, title: "QR дамжуулалт", text: "Check-in болон захиалга баталгаажуулах QR үүсгэнэ." },
  { icon: Bell, title: "Мэдэгдэл", text: "Батлагдсан, цуцлагдсан, сануулга, урамшууллын урсгалтай." },
  { icon: Lock, title: "Аюулгүй байдал", text: "Rate limit, validation, auth session, CSRF header-тай." },
  { icon: BadgeCheck, title: "Ирээдүйд бэлэн өгөгдөл", text: "Одоогоор mock repository, дараа нь UI өөрчлөхгүйгээр Prisma." },
];

export default function HomePage() {
  return (
    <Shell>
      <section className="container" style={{ padding: "1.5rem 0 3rem" }}>
        <div className="glass" style={{ borderRadius: 32, padding: "clamp(1.25rem, 4vw, 3rem)", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at top right, rgba(124,58,237,0.22), transparent 32%), radial-gradient(circle at bottom left, rgba(34,211,238,0.12), transparent 28%)" }} />
          <div style={{ position: "relative", display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", alignItems: "center" }}>
            <div>
              <p style={{ letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", fontSize: 12, margin: "0 0 12px" }}>PC тоглоомын төвийн захиалгын систем</p>
              <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.8rem)", lineHeight: 0.98, margin: 0, maxWidth: 760 }}>Хурдан захиалж, төлж, check-in хийгээрэй.</h1>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, maxWidth: 620, margin: "1rem 0 1.5rem" }}>
                QPay, SocialPay, банк шилжүүлгийн туршилт, баримт үүсгэх, PDF татах, QR код, мөн админ/хүлээн авах самбар бүгд mock repository дээр ажиллана.
              </p>
              <div className="hero-actions" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link className="primary" href="/reserve">Захиалгаа эхлүүлэх <ArrowRight size={16} /></Link>
                <Link className="secondary" href="/admin">Админ самбар нээх</Link>
              </div>
            </div>
            <div className="glass" style={{ borderRadius: 24, padding: 18, background: "rgba(255,255,255,0.04)" }}>
              <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
                <Stat label="Батлагдсан" value="128" />
                <Stat label="Өнөөдөр" value="36" />
                <Stat label="Орлого" value="₮4.8M" />
                <Stat label="Суудлын ашиглалт" value="92%" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: "3rem" }}>
        <div className="grid feature-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="glass" style={{ borderRadius: 22, padding: 18 }}>
                <Icon size={20} color="var(--accent-2)" />
                <h3 style={{ margin: "0.8rem 0 0.4rem" }}>{feature.title}</h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <style>{`
        @media (max-width: 800px) {
          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-actions > a {
            width: 100%;
          }

          .stats-grid {
            grid-template-columns: 1fr !important;
          }

          .feature-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass" style={{ borderRadius: 18, padding: 16 }}>
      <div style={{ color: "var(--muted)", fontSize: 12, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800 }}>{value}</div>
    </div>
  );
}
