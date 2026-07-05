"use client";

import Link from "next/link";
import { Ticket } from "lucide-react";

const navItems = [
  { href: "/reserve", label: "Захиалах" },
  { href: "/reception", label: "Хүлээн авах" },
  { href: "/admin", label: "Админ" },
  { href: "/auth/signin", label: "Нэвтрэх" },
];

export function Shell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <header className="container" style={{ padding: "1rem 0" }}>
        <div className="glass shell-inner" style={{ borderRadius: 20, padding: "1rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 14, background: "linear-gradient(135deg, rgba(124,58,237,0.9), rgba(34,211,238,0.8))", display: "grid", placeItems: "center" }}>
              <Ticket size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 800 }}>PC Захиалгын Арена</div>
              <div style={{ color: "var(--muted)", fontSize: 12 }}>Тоглоом · захиалга · төлбөр</div>
            </div>
          </Link>
          <nav className="shell-nav" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} style={{ color: "var(--muted)", textDecoration: "none", fontSize: 14 }}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>

      <style>{`
        @media (max-width: 720px) {
          .shell-inner {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .shell-nav {
            width: 100%;
            justify-content: flex-start !important;
            gap: 0.75rem 1rem;
          }
        }
      `}</style>
    </div>
  );
}
