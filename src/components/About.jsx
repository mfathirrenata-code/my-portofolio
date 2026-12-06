import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Status bahasa saat ini (en / id)
  const { lang } = useLanguage();

  // Kamus terjemahan untuk halaman ini
  const content = {
    en: {
      title: "The Architect",
      headline: "Crafting Digital",
      headlineSpan: "Masterpieces.",
      p1: "Hello! I'm Muhammad Fathir Renata. An Informatics Engineering student at Politeknik Caltex Riau (PCR) driven by a profound passion for creating scalable digital experiences and robust modern architectures.",
      p2: "My core focus is Full-Stack Web Development, engineering scalable and robust applications from the ground up. Over the past 4 years in the IT landscape, I have also cultivated strong complementary skills in UI/UX, 3D modeling, and mobile development, empowering me to deliver comprehensive and highly versatile digital solutions.",
      years: "Years\nExperience",
      projects: "Projects\nBuilt",
      core: "Core Disciplines",
      descUI: "Clean & Minimalist",
      desc3D: "Blender",
      descAI: "Android Studio"
    },
    id: {
      title: "Sang Arsitek",
      headline: "Merangkai Mahakarya",
      headlineSpan: "Digital.",
      p1: "Halo! Saya Muhammad Fathir Renata. Mahasiswa Teknik Informatika di Politeknik Caltex Riau (PCR) dengan semangat tinggi dalam menciptakan pengalaman digital yang skalabel dan arsitektur modern yang kokoh.",
      p2: "Fokus utama saya adalah Full-Stack Web Development, merancang aplikasi yang tangguh dan skalabel dari hulu ke hilir. Selama 4 tahun mendalami dunia IT, saya juga mengasah keahlian pendukung di bidang UI/UX, pemodelan 3D, dan pengembangan mobile, yang memungkinkan saya menghadirkan solusi digital yang komprehensif dan serbaguna.",
      years: "Tahun\nPengalaman",
      projects: "Proyek\nDibuat",
      core: "Fokus Disiplin Ilmu",
      descUI: "Bersih & Minimalis",
      desc3D: "Blender",
      descAI: "Android Studio"
    }
  };

  const t = content[lang];

  // Reveal sekali saja: setelah muncul, observer dimatikan
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative w-full min-h-[100svh] flex items-center justify-center py-24 px-6 bg-white z-10 snap-start">
      <div
        ref={sectionRef}
        className={`max-w-6xl mx-auto w-full transition-all duration-700 ease-out transform flex flex-col items-center motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* --- HEADER --- */}
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em] mb-6">{t.title}</h2>
          <h3 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[1.1] mb-6">
            {t.headline} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">{t.headlineSpan}</span>
          </h3>
        </div>

        {/* --- PANORAMIC IMAGE --- */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] max-h-[550px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden mb-16 shadow-2xl group bg-gray-100">
          <div className="absolute inset-0 bg-gray-900/10 z-10 group-hover:bg-transparent transition-colors duration-700"></div>
          <img
            src="/about-cover.jpg"
            alt="Workspace Muhammad Fathir Renata"
            loading="lazy"
            className="w-full h-full object-cover object-[50%_38%] scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out"
          />
        </div>

        {/* --- KONTEN & STATISTIK --- */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 w-full items-center mb-20">
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-lg leading-relaxed mb-6 whitespace-pre-line">{t.p1}</p>
            <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">{t.p2}</p>
          </div>

          <div className="flex items-center justify-center gap-12 lg:gap-16 border-y border-gray-100 py-10">
            <div className="text-center">
              <h4 className="text-6xl lg:text-7xl font-black text-gray-900 tracking-tighter mb-2">4<span className="text-blue-600">+</span></h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-[0.2em] whitespace-pre-line">{t.years}</p>
            </div>
            <div className="w-px h-24 bg-gray-200"></div>
            <div className="text-center">
              <h4 className="text-6xl lg:text-7xl font-black text-gray-900 tracking-tighter mb-2">7<span className="text-blue-600">+</span></h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-[0.2em] whitespace-pre-line">{t.projects}</p>
            </div>
          </div>
        </div>

        {/* --- GRID BIDANG FOKUS --- */}
        <div className="w-full">
          <h4 className="text-center text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">{t.core}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full px-4 md:px-0">

            <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-3xl text-center hover:bg-white hover:shadow-lg hover:shadow-gray-200/70 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white shadow-sm text-blue-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 md:mb-6">💻</div>
              <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Full Stack Developer</h4>
              <p className="text-xs md:text-sm text-gray-500">React, Laravel, Node.js</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-3xl text-center hover:bg-white hover:shadow-lg hover:shadow-gray-200/70 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white shadow-sm text-blue-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 md:mb-6">🎨</div>
              <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">UI/UX Design</h4>
              <p className="text-xs md:text-sm text-gray-500">{t.descUI}</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-3xl text-center hover:bg-white hover:shadow-lg hover:shadow-gray-200/70 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white shadow-sm text-blue-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 md:mb-6">🧊</div>
              <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">3D Modelling</h4>
              <p className="text-xs md:text-sm text-gray-500">{t.desc3D}</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-3xl text-center hover:bg-white hover:shadow-lg hover:shadow-gray-200/70 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white shadow-sm text-blue-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 md:mb-6">🧠</div>
              <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Android Developer</h4>
              <p className="text-xs md:text-sm text-gray-500">{t.descAI}</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}