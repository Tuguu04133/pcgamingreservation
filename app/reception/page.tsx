import { Shell } from "@/components/Shell";
import { mockReservationRepository } from "@/lib/repositories/mock";

export default async function ReceptionPage() {
  const reservations = await mockReservationRepository.list();

  return (
    <Shell>
      <section className="container" style={{ padding: "1rem 0 3rem" }}>
        <h1 style={{ margin: "0 0 1rem" }}>Хүлээн авах самбар</h1>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {reservations.map((reservation) => (
            <article key={reservation.id} className="glass" style={{ borderRadius: 22, padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <strong>{reservation.customerName}</strong>
                <span style={{ color: reservation.status === "confirmed" ? "var(--success)" : "var(--muted)" }}>{reservation.status === "confirmed" ? "Батлагдсан" : reservation.status === "cancelled" ? "Цуцлагдсан" : reservation.status === "completed" ? "Дууссан" : "Хүлээгдэж байна"}</span>
              </div>
              <p style={{ color: "var(--muted)" }}>Суудал: {reservation.seatIds.join(", ")}</p>
              <p style={{ color: "var(--muted)" }}>Цаг: {new Date(reservation.startsAt).toLocaleString()}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
