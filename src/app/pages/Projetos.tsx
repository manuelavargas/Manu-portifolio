import fotoSOS from "../../imagem/dog.png";
import fotoHello from "../../imagem/nebula.png"; 
import fotoNiq from "../../imagem/meu.jpeg";
import { LinkButton } from "../components/LinkButton";

const projects = [
  {
    id: 1,
    emoji: "🐾",
    img: fotoSOS, // Use a variável importada aqui
    imgAlt: "SOS Vida de Animais",
    title: "SOS Vida de Animais",
    tag: "ONG",
    tagColor: "#6abf8a",
    tagBg: "#e6f7ef",
    description:
      "Site institucional para a ONG SOS Vida de Animais, com informações sobre adoção responsável, histórias de resgate e formas de doação. Feito com React e Supabase.",
    techs: ["React", "Supabase", "Tailwind"],
  },
  {
    id: 2,
    emoji: "🎀",
    img: fotoHello, // Use a variável importada aqui
    imgAlt: "Hello Kitty Insta",
    title: "Hello Kitty Insta",
    tag: "Web App",
    tagColor: "#d4789b",
    tagBg: "#f9d4e8",
    description:
      "Recriação visual do Instagram com tema Hello Kitty: feed fofo, stories, curtidas e comentários.",
    techs: ["React", "CSS Modules", "Firebase"],
  },
  {
    id: 3,
    emoji: "🎰",
    img: fotoNiq, // Use a variável importada aqui
    imgAlt: "Caça-Níquel",
    title: " Caça-Níquel",
    tag: "Jogo",
    tagColor: "#9b78d4",
    tagBg: "#ede6f9",
    description:
      "Jogo de caça-níquel feito com peças 3D, arduino, led , fios de cobre etc , para fins educativos. ",
    techs: ["JavaScript", "Canvas", "CSS"],
  },
];

export function Projetos() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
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
          meus projetos ✦
        </p>
        <h1
          style={{
            fontFamily: "'Pacifico', cursive",
            color: "#3d2b3d",
            fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
            marginBottom: "2.5rem",
          }}
        >
          O que eu criei 🌷
        </h1>

        <div className="flex flex-col gap-5" style={{ marginBottom: "3rem" }}>
          {projects.map((p) => (
            <div
              key={p.id}
              style={{
                background: "#fff",
                border: "1.5px solid rgba(212,120,155,0.18)",
                borderRadius: "20px",
                padding: "1.75rem",
                transition: "box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 6px 30px rgba(212,120,155,0.15)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
              }
            >
              <div className="flex gap-4">
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "14px",
                    flexShrink: 0,
                    background: "#f3e6f5",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: "0.5rem" }}>
                    <h2
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontWeight: 700,
                        color: "#3d2b3d",
                        fontSize: "1.1rem",
                        margin: 0,
                      }}
                    >
                      {p.title}
                    </h2>
                    <span
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.72rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: p.tagColor,
                        background: p.tagBg,
                        padding: "3px 10px",
                        borderRadius: "999px",
                      }}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      color: "#7a5a7a",
                      fontSize: "0.92rem",
                      lineHeight: 1.7,
                      marginBottom: "1rem",
                    }}
                  >
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "'Nunito', sans-serif",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "#9e7a9e",
                          background: "#f7eef7",
                          padding: "3px 12px",
                          borderRadius: "999px",
                          border: "1px solid rgba(158,122,158,0.2)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <LinkButton to="/" variant="soft">← Voltar para o início</LinkButton>
      </div>
    </main>
  );
}
