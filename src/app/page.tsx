"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [language, setLanguage] = useState("pt");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });

  // idioma
  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) setLanguage(savedLang);
  }, []);

  useEffect(() => {
    localStorage.setItem("lang", language);
  }, [language]);

  // mouse global (glow + pyffy)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 0;
  const centerY = typeof window !== "undefined" ? window.innerHeight / 2 : 0;

  // botão magnético
  const handleMouseMoveBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    setBtnPos({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeaveBtn = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LOGO (gradiente corrigido) */}
          <h1
            className="text-lg font-bold inline-block"
            style={{
              background: "linear-gradient(to right, #a855f7, #ec4899, #9333ea)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Pyffy.ai 🐺
          </h1>

          {/* IDIOMA */}
          <div className="flex gap-2">
            <button
  onClick={() => setLanguage("pt")}
  className={`px-3 py-1 rounded-lg transition ${
    language === "pt"
      ? "bg-purple-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.7)]"
      : "bg-white/10 hover:bg-white/20"
  }`}
>
  🇧🇷
</button>

<button
  onClick={() => setLanguage("en")}
  className={`px-3 py-1 rounded-lg transition transform hover:scale-110 ${
    language === "en"
      ? "bg-purple-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.7)]"
      : "bg-white/10 hover:bg-white/20"
  }`}
>
  🇺🇸
</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main className="pt-24 relative bg-black text-white min-h-screen flex items-center justify-center overflow-hidden">

        {/* GLOW QUE SEGUE O MOUSE */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(168,85,247,0.15), transparent 80%)`,
          }}
        />

        {/* CONTAINER */}
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center relative z-10 px-6">

          {/* TEXTO */}
          <div className="space-y-6 text-center md:text-left">

            {/* TÍTULO (gradiente corrigido) */}
            <h1
              className="text-5xl md:text-6xl font-bold inline-block"
              style={{
                background: "linear-gradient(to right, #a855f7, #ec4899, #9333ea)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Pyffy.ai 🐺
            </h1>

            <p className="text-gray-400 text-lg max-w-md">
              {language === "pt"
                ? "Sua inteligência artificial pessoal, feita para impressionar com fofura e eficiência."
                : "Your personal artificial intelligence, designed to impress with cuteness and efficiency."}
            </p>

            {/* BOTÃO PREMIUM */}
            <button
              onMouseMove={handleMouseMoveBtn}
              onMouseLeave={handleMouseLeaveBtn}
              style={{
                transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
              }}
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold transition duration-200 hover:scale-110 hover:-translate-y-1 hover:bg-gray-200 hover:shadow-[0_0_25px_rgba(168,85,247,0.8)]"
            >
              {language === "pt" ? "Download em breve" : "Download coming soon"}
            </button>

          </div>

          {/* PYFFY */}
          <div className="flex justify-center md:justify-end">
            <Image
              src="/images/pyffy_code.png"
              alt="Pyffy programando"
              width={320}
              height={320}
              style={{
                transform: `translate(
                  ${(mousePosition.x - centerX) * 0.02}px,
                  ${(mousePosition.y - centerY) * 0.02}px
                )`,
              }}
              className="transition-transform duration-200 ease-out hover:scale-110 drop-shadow-[0_0_30px_rgba(168,85,247,0.6)]"
            />
          </div>

        </div>
      </main>

      {/* FEATURES */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            {language === "pt" ? "O que é o Pyffy? 🐺" : "What is Pyffy? 🐺"}
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            {language === "pt"
              ? "O Pyffy é uma inteligência artificial pessoal que combina tecnologia avançada com uma experiência única."
              : "Pyffy is a personal AI that combines advanced technology with a unique experience."}
          </p>

          <Image
            src="/images/pyffy-cute.png"
            alt="Pyffy fofo"
            width={160}
            height={160}
            className="mx-auto mt-6"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-10">

            <div className="bg-white/5 p-6 rounded-2xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">
                🎤 {language === "pt" ? "Comandos por voz" : "Voice commands"}
              </h3>
              <p className="text-gray-400">
                {language === "pt"
                  ? "Controle seu computador falando."
                  : "Control your computer with your voice."}
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">
                ⚡ {language === "pt" ? "Respostas rápidas" : "Fast responses"}
              </h3>
              <p className="text-gray-400">
                {language === "pt"
                  ? "Assistência ágil no dia a dia."
                  : "Fast assistance for daily tasks."}
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-2">
                💜 {language === "pt" ? "Personalidade única" : "Unique personality"}
              </h3>
              <p className="text-gray-400">
                {language === "pt"
                  ? "Um assistente carismático."
                  : "A charismatic assistant."}
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}