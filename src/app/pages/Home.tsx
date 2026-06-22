import { LinkButton } from "../components/LinkButton";

export function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
      {/* decorative blobs */}
      <div
        aria-hidden
        style={{
          position: "fixed", top: "-80px", right: "-80px",
          width: "320px", height: "320px",
          background: "radial-gradient(circle, #f9d4e8 0%, transparent 70%)",
          zIndex: 0, pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "fixed", bottom: "-60px", left: "-60px",
          width: "260px", height: "260px",
          background: "radial-gradient(circle, #f3e6f5 0%, transparent 70%)",
          zIndex: 0, pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "560px" }}>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            color: "#d4789b",
            fontSize: "0.9rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          olá, mundo ✦
        </p>
        <h1
          style={{
            fontFamily: "'Pacifico', cursive",
            color: "#3d2b3d",
            fontSize: "clamp(2.2rem, 6vw, 3.4rem)",
            lineHeight: 1.2,
            marginBottom: "1.25rem",
          }}
        >
          Oi! Eu sou a Manu 🌸
        </h1>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            color: "#9e7a9e",
            fontSize: "1.05rem",
            lineHeight: 1.75,
            marginBottom: "2.5rem",
          }}
        >
          Desenvolvedora em formação, apaixonada por projetos que misturam tecnologia e afeto.
          Bem-vinda ao meu portfólio ♡
        </p>
        <LinkButton to="/sobre">Saiba mais sobre mim →</LinkButton>
      </div>
    </main>
  );
}
