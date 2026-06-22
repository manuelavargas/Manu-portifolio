import { NavLink } from "react-router";

export function Navbar() {
  return (
    <nav
      style={{
        background: "rgba(253, 246, 249, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(212, 120, 155, 0.18)",
      }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <span
          style={{ fontFamily: "'Pacifico', cursive", color: "#d4789b", fontSize: "1.4rem" }}
        >
          manu ✿
        </span>
        <div className="flex gap-6">
          {[
            { to: "/", label: "Home" },
            { to: "/sobre", label: "Sobre" },
            { to: "/projetos", label: "Projetos" },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              style={({ isActive }) => ({
                fontFamily: "'Nunito', sans-serif",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#d4789b" : "#9e7a9e",
                textDecoration: "none",
                paddingBottom: "4px",
                borderBottom: isActive ? "2px solid #d4789b" : "2px solid transparent",
                transition: "all 0.2s ease",
              })}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
