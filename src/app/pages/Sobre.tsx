import { LinkButton } from "../components/LinkButton";

const skills = ["React", "Json", "Tailwind CSS", "Html", "Node.js"];

export function Sobre() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            color: "#d4789b",
            fontSize: "0.85rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          sobre mim ✦
        </p>
        <h1
          style={{
            fontFamily: "'Pacifico', cursive",
            color: "#3d2b3d",
            fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
            marginBottom: "1.75rem",
          }}
        >
          Quem sou eu?
        </h1>

        <div
          style={{
            background: "#fff",
            border: "1.5px solid rgba(212,120,155,0.18)",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "2rem",
          }}
        >
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              color: "#5a3f5a",
              lineHeight: 1.8,
              marginBottom: "1rem",
            }}
          >
            Oi! Sou a <strong>Manu</strong>, estudante de Informatica com muita vontade de
            criar coisas bonitas e funcionais. Acredito que tecnologia pode transformar e ajudar
            pessoas — por isso os meus projetos sempre têm um propósito.
          </p>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              color: "#5a3f5a",
              lineHeight: 1.8,
            }}
          >
            Quando não estou codando, estou cuidando de gatinhos, assistindo séries ou
            desenhando interfaces. ✨
          </p>
        </div>

        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
            color: "#3d2b3d",
            marginBottom: "1rem",
          }}
        >
          Tecnologias que uso:
        </p>
        <div className="flex flex-wrap gap-3" style={{ marginBottom: "2.5rem" }}>
          {skills.map((s) => (
            <span
              key={s}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 600,
                fontSize: "0.85rem",
                background: "#f9d4e8",
                color: "#b05a7a",
                padding: "6px 16px",
                borderRadius: "999px",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        <LinkButton to="/projetos">Ver meus projetos →</LinkButton>
      </div>
    </main>
  );
}
