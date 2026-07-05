import { Shell } from "@/components/Shell";
import { mockNotificationRepository, mockReservationRepository, mockUserRepository } from "@/lib/repositories/mock";

export default async function AdminPage() {
  const reservations = await mockReservationRepository.list();
  const users = await mockUserRepository.list();
  const notifications = await mockNotificationRepository.listByUserId("usr_customer");

  return (
    <Shell>
      <section className="container" style={{ padding: "1rem 0 3rem" }}>
        <h1 style={{ margin: "0 0 1rem" }}>Админ самбар</h1>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: 16 }}>
          <Card label="Хэрэглэгч" value={users.length} />
          <Card label="Захиалга" value={reservations.length} />
          <Card label="Мэдэгдэл" value={notifications.length} />
        </div>
        <div className="glass" style={{ borderRadius: 24, padding: 18 }}>
          {reservations.map((reservation) => (
            <div key={reservation.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div>
                <strong>{reservation.customerName}</strong>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>{reservation.branch} · {reservation.seatIds.join(", ")}</div>
              </div>
              <div style={{ color: reservation.status === "confirmed" ? "var(--success)" : "var(--muted)" }}>{reservation.status === "confirmed" ? "Батлагдсан" : reservation.status === "cancelled" ? "Цуцлагдсан" : reservation.status === "completed" ? "Дууссан" : "Хүлээгдэж байна"}</div>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 16 }}>
      <div style={{ color: "var(--muted)", fontSize: 12 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 28 }}>{value}</div>
    </div>
  );
}
