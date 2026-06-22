import { Link } from "react-router";

interface LinkButtonProps {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "soft";
}

export function LinkButton({ to, children, variant = "primary" }: LinkButtonProps) {
  const base: React.CSSProperties = {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 700,
    display: "inline-block",
    padding: "10px 28px",
    borderRadius: "999px",
    textDecoration: "none",
    transition: "all 0.2s ease",
    fontSize: "0.95rem",
    cursor: "pointer",
  };

  const styles: Record<string, React.CSSProperties> = {
    primary: { ...base, background: "#d4789b", color: "#fff" },
    soft: { ...base, background: "#f3e6f5", color: "#d4789b", border: "1.5px solid #d4789b" },
  };

  return (
    <Link to={to} style={styles[variant]}>
      {children}
    </Link>
  );
}
