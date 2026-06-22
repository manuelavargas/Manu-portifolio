import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Sobre } from "./pages/Sobre";
import { Projetos } from "./pages/Projetos";

export default function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          background: "#fdf6f9",
          fontFamily: "'Nunito', sans-serif",
        }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
