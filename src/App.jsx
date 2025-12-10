import React, { useState } from "react";
import { motion } from "framer-motion";
import { SiHtml5, SiTailwindcss, SiPhp, SiReact, SiCss3, SiJavascript, } from "react-icons/si";
import { SiGmail, SiDiscord, SiGithub, SiInstagram, SiWhatsapp } from "react-icons/si";

export default function TokitoMuichiroPortfolio() {
  const fade = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }
  const [menuOpen, setMenuOpen] = useState(false);
  const projects = [
    {
      id: 1,
      title: "Portofolio — Yuta",
      desc: "Kosong",
      tags: ["React", "Tailwind", "Framer Motion"],
      img: "/muichiro3.jpeg",
      live: "#",
      code: "#",
    },
    {
      id: 2,
      title: "Portofolio — Deku",
      desc: "Kosong",
      tags: ["HTML", "CSS", "Java Script"],
      img: "/muichiro2.jpeg",
      live: "#",
      code: "#",
    },
    {
      id: 3,
      title: "Portofolio — Sung Jinwo ",
      desc: "Kosong",
      tags: ["React", "Tailwind", "Framer Motion"],
      img: "/muichiro1.jpeg",
      live: "#",
      code: "#",
    },
  ];

  const skills = [
    { name: "HTML", level: 50 },
    { name: "CSS", level: 30 },
    { name: "Java Script", level: 20 },
    { name: "Tailwind CSS", level: 20 },
    { name: "PHP", level: 40 },
    { name: "React", level: 10 },
  ];


  const skillIcons = {
    React: <SiReact className="w-5 h-5 text-[#61DAFB]" />,
    "Tailwind CSS": <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" />,
    PHP: <SiPhp className="w-5 h-5 text-[#777BB4]" />,
    HTML: <SiHtml5 className="w-5 h-5 text-[#E34F26]" />,
    "Java Script": <SiJavascript className="w-5 h-5 text-[#E34F26]" />,
    CSS: <SiCss3 className="w-5 h-5 text-[#E34F26]" />,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF9F6] via-[#D9F3F0] to-white text-[#06201F] antialiased">
      {/* FOG LAYERS */}
      <div className="pointer-events-none absolute inset-0 animate-[fog1_20s_linear_infinite] opacity-40 bg-[url('https://i.ibb.co/3yfnkGX/fog.png')] bg-cover"></div>
      <div className="pointer-events-none absolute inset-0 animate-[fog2_35s_linear_infinite] opacity-30 bg-[url('https://i.ibb.co/3yfnkGX/fog.png')] bg-cover mix-blend-soft-light"></div>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed w-full z-30 top-0"
      >
        <nav className="backdrop-blur-md bg-white/20 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                {/* Logo */}
                <img
                  src="/tokito3.jpeg"
                  alt="Logo"
                  className="w-10 h-10 rounded-full object-cover shadow-md"
                />
              </div>
              <div className="font-semibold text-[#06312E]">Jayy — Mist Dev</div>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#home" className="hover:underline">Home</a>
              <a href="#about" className="hover:underline">About</a>
              <a href="#projects" className="hover:underline">Projects</a>
              <a href="#skills" className="hover:underline">Skills</a>
              <a href="#contact" className="hover:underline">Contact</a>
            </div>

            <button
              className="md:hidden p-2 rounded-md bg-white/30"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="#05201F" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden px-6 pb-4">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
                <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              </div>
            </div>
          )}
        </nav>
      </motion.header>

      <main className="pt-20 relative">

        {/* MIST PARTICLES */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          {Array.from({ length: 20 }).map((_, i) => {
            const size = Math.random() * 60 + 40; // ukuran partikel
            const xStart = Math.random() * 100; // posisi awal
            const yStart = Math.random() * 100;
            const duration = Math.random() * 20 + 15; // durasi animasi
            return (
              <motion.div
                key={i}
                initial={{ x: xStart + "%", y: yStart + "%", opacity: 0 }}
                animate={{
                  x: [xStart + "%", xStart + 10 + "%", xStart + "%"],
                  y: [yStart + "%", yStart + 10 + "%", yStart + "%"],
                  opacity: [0, Math.random() * 0.3 + 0.2, 0],
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: Math.random() * 5,
                }}
                className="absolute bg-white/20 rounded-full"
                style={{
                  width: size,
                  height: size,
                  filter: "blur(40px)",
                }}
              />
            );
          })}
        </div>

        {/* HERO */}
        <motion.section
          id="home"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-14 relative z-10"
        >
          {/* LEFT TEXT */}
          <div className="flex-1 relative">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-5xl md:text-6xl font-extrabold leading-tight text-[#06312E]"
            >
              Jajang
              <br />
              <span className="text-[#0A6C63]">Calm & Focused</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35 }}
              className="mt-5 text-[#06433E] opacity-90 max-w-xl leading-relaxed"
            >
              Seperti Tokito Muichiro — saya percaya pada kesederhanaan dan presisi.
              Saya membuat website yang tenang, lembut, dan efisien.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45 }}
              className="mt-7 flex gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center px-6 py-3 rounded-2xl bg-gradient-to-r from-[#8BE1D8] to-[#6ECAC0] text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-2xl border border-white/30 text-sm hover:bg-white/20 transition-all"
              >
                Contact
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-sm"
            >
              <Stat label="Pengalaman" value="0+" />
              <Stat label="Projects" value="5++" />
              <Stat label="Focus" value="Mist UI" />
            </motion.div>
          </div>

          {/* RIGHT IMAGE — TOKITO */}
          <div className="flex-1 relative flex items-center justify-center">
            {/* Glow Fog Behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-[320px] h-[320px] md:w-[380px] md:h-[380px] rounded-full bg-cyan-100/40 blur-3xl"
            />

            {/* Floating Image */}
            <motion.img
              src="/tokito4.jpeg"
              className="relative w-64 md:w-80 drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] select-none"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: [0, -10, 0],
                scale: 1
              }}
              transition={{
                duration: 1.2,
                delay: 0.5,
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />
          </div>
        </motion.section>
      </main>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-16 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="bg-white/20 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
        >
          {/* ICON / AVATAR */}
          <div className="w-36 h-36 rounded-full overflow-hidden">
            <img
              src="/tokito1.jpeg"
              alt="About Me"
              className="w-full h-full object-cover"
            />
          </div>


          {/* TEXT */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-[#06312E]">About Me</h3>
            <p className="mt-4 text-[#06433E] opacity-90 leading-relaxed text-sm md:text-base">
              Saya seorang Mahasiswa STKIP Mutiara Banten dengan minat kuat dibidang web developer yang fokus pada kesederhanaan, presisi, dan pengalaman pengguna yang tenang.
              Prinsip desain saya hapus yang tidak perlu, pertajam yang penting, dan jaga interaksi tetap halus.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="#projects"
                className="px-5 py-2 rounded-2xl bg-gradient-to-r from-[#8BE1D8] to-[#6ECAC0] text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                See my projects
              </a>
              <a
                href="#skills"
                className="px-5 py-2 rounded-2xl border border-white/30 text-sm hover:bg-white/20 transition-all"
              >
                Skill's Me
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative max-w-6xl mx-auto px-6 py-16 overflow-hidden">
        {/* Mist Particles Background */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: Math.random() * 1200 - 600,
                y: Math.random() * 600 - 300,
                scale: Math.random() * 0.6 + 0.4,
              }}
              animate={{
                opacity: Math.random() * 0.25 + 0.1,
                x: Math.random() * 1200 - 600,
                y: Math.random() * 600 - 300,
                scale: Math.random() * 0.6 + 0.6,
              }}
              transition={{
                duration: Math.random() * 20 + 15,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="absolute w-48 h-48 bg-white/10 rounded-full blur-3xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: "blur(50px)",
              }}
            />
          ))}
        </div>

        {/* Animated Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-3xl md:text-4xl font-bold text-[#06312E]"
        >
          Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative text-sm mt-2 text-[#06433E] opacity-80 max-w-xl"
        >
          Proyek-proyek yang membawa keheningan desain bersama kegunaan.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -5, scale: 1.03 }}
              className="relative rounded-2xl p-5 bg-white/20 backdrop-blur-lg border border-white/10 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              {p.img && (
                <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              <h3 className="font-semibold text-lg md:text-xl text-[#0A6C63]">{p.title}</h3>
              <p className="text-sm mt-2 text-[#063f38] opacity-90">{p.desc}</p>

              <div className="mt-4 flex gap-2 flex-wrap">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded-full bg-white/20 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-2xl bg-gradient-to-r from-[#8BE1D8] to-[#6ECAC0] shadow-md hover:shadow-lg transition-all"
                >
                  Lihat
                </a>
                <a
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-2xl border border-white/20 hover:bg-white/10 transition-all"
                >
                  Syntak
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* SKILLS */}
      <section id="skills" className="relative max-w-5xl mx-auto px-6 py-12 overflow-hidden">
        {/* Mist particles di belakang */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: Math.random() * 0.3 + 0.1 }}
              transition={{
                duration: Math.random() * 12 + 8,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="absolute w-36 h-36 bg-white/10 blur-3xl rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: "blur(45px)",
              }}
            />
          ))}
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-bold relative z-10"
        >
          Skills Mist Blade
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-sm mt-2 relative z-10"
        >
          Tools dan kemampuan — tipis, efektif, terlatih.
        </motion.p>

        <div className="mt-6 space-y-4 relative z-10">
          {skills.map((s, idx) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
            >
              <div className="flex justify-between items-center text-sm mb-1">
                <div className="flex items-center gap-2">
                  {skillIcons[s.name]}
                  <span>{s.name}</span>
                </div>
                <div>{s.level}%</div>
              </div>
              <div className="h-2 w-full rounded-full bg-white/30">
                <motion.div
                  className="h-2 rounded-full"
                  style={{ background: "linear-gradient(90deg, #8BE1D8, #6ECAC0)" }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-bold text-[#06312E]"
        >
          Contact
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-sm mt-2 text-[#06433E] opacity-80"
        >
          Jangkau saya untuk kolaborasi atau pertanyaan.
        </motion.p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/40 backdrop-blur-md border border-white/10 rounded-xl p-6"
          >
            <h3 className="font-semibold text-[#06312E]">Get in touch</h3>
            <p className="text-sm mt-2 text-[#06433E] opacity-80">
              Butuh Bantuan? Kirim ajh.
            </p>
            <ContactForm />
          </motion.div>

          {/* OTHER WAYS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="rounded-xl p-6 bg-gradient-to-br from-white/10 to-[#EAF9F6] border border-white/10 shadow-lg"
          >
            <h4 className="font-semibold text-[#06312E]">Other ways</h4>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: <SiGmail className="w-5 h-5 text-red-500" />, label: "jajangdoang248@gmail.com", link: "mailto:your.email@example.com" },
                { icon: <SiDiscord className="w-5 h-5 text-[#7289DA]" />, label: "jayyazza" },
                { icon: <SiGithub className="w-5 h-5 text-black" />, label: "github.com/Jayyazza", link: "https://github.com/username" },
                { icon: <SiInstagram className="w-5 h-5 text-pink-500" />, label: "@jangskui_", link: "https://instagram.com/username" },
                { icon: <SiWhatsapp className="w-5 h-5 text-green-500" />, label: "+62 812-9277-2310", link: "https://wa.me/6281234567890" },
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.link || "#"}
                  target="_blank"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="flex items-center gap-2 text-sm text-[#06433E] opacity-90 hover:text-[#0A6C63] transition-colors duration-200"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>


      <footer className="max-w-5xl mx-auto px-6 py-8 text-center text-sm text-[#063f38] opacity-80">
        © {new Date().getFullYear()} — Jayy inspired by Tokito Muichiro.
      </footer>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white/30 backdrop-blur rounded-lg p-3 text-center">
      <div className="text-sm opacity-80">{label}</div>
      <div className="font-semibold text-lg">{value}</div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Simple demo: open mailto with content. Replace with API call in production.
    const subject = encodeURIComponent(`Contact from ${form.name}`);
    const body = encodeURIComponent(form.message + `\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return <div className="p-4 rounded-md bg-white/30">Thanks — message composer opened.</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="w-full rounded-md p-3 bg-white/30 border border-white/10" />
      <input name="email" value={form.email} onChange={handleChange} required placeholder="Your email" className="w-full rounded-md p-3 bg-white/30 border border-white/10" />
      <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Message" rows={4} className="w-full rounded-md p-3 bg-white/30 border border-white/10" />
      <div className="flex gap-3">
        <button type="submit" className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#8BE1D8] to-[#6ECAC0]">Send</button>
        <button type="button" onClick={() => setForm({ name: "", email: "", message: "" })} className="px-4 py-2 rounded-2xl border">Reset</button>
      </div>
    </form>
  );
}
