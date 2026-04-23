"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"
import { MapPin } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-[#0A0A0A] overflow-hidden">

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Radial glow — golden, subtle */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 65% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Top bar */}
      <motion.div
        className="relative z-20 py-5 px-6 md:px-16 flex items-center justify-between"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border border-[#D4AF37]/60 flex items-center justify-center">
            <span className="text-xs font-bold text-[#D4AF37] font-serif tracking-wide">JM</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-white/90 font-semibold text-sm tracking-wide">Joice Mazzini</p>
            <p className="text-white/30 text-[10px] tracking-[0.25em] uppercase">Nutrição Funcional</p>
          </div>
        </div>

        <div className="flex items-center gap-2 border border-[#D4AF37]/25 px-4 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
          <span className="text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase">Vagas Abertas</span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex items-center relative z-10">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-16 py-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-end gap-10 lg:gap-0">

            {/* ── LEFT: Text ── */}
            <motion.div
              className="flex-1 text-center lg:text-left lg:pb-16 lg:pr-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              {/* Mobile: eyebrow + photo side-by-side */}
              <div className="lg:hidden flex items-center gap-4 justify-center mb-6">
                {/* Circular photo — mobile only, beside title */}
                <motion.div
                  className="flex-shrink-0"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
                    <Image
                      src={CONFIG.fotoCircular}
                      alt={CONFIG.nome}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                </motion.div>
                {/* Eyebrow — mobile */}
                <div className="flex flex-col items-start gap-1">
                  <span className="text-[#D4AF37] text-[10px] font-bold tracking-[0.25em] uppercase leading-tight">
                    Especialista em
                  </span>
                  <span className="text-[#D4AF37] text-[10px] font-bold tracking-[0.25em] uppercase leading-tight">
                    TEA &amp; TDAH
                  </span>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="block w-4 h-px bg-[#D4AF37]/60" />
                    <span className="text-white/30 text-[9px] tracking-widest uppercase">{CONFIG.crn}</span>
                  </div>
                </div>
              </div>

              {/* Eyebrow — desktop only */}
              <div className="hidden lg:inline-flex items-center gap-2 mb-7">
                <span className="block w-6 h-px bg-[#D4AF37]" />
                <span className="text-[#D4AF37] text-[11px] font-bold tracking-[0.3em] uppercase">
                  Especialista em TEA &amp; TDAH
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif uppercase leading-[0.9] mb-7 text-white">
                <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">Autismo</span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#D4AF37]">&amp; Nutrição</span>
                <span className="block text-xl sm:text-2xl lg:text-3xl font-sans font-light text-white/40 mt-3 tracking-wide normal-case">
                  Da Teoria à Prática
                </span>
              </h1>

              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                Atendimento especializado em Autismo, TDAH, seletividade alimentar e suplementação individualizada para famílias atípicas.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-10 text-white/30">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="text-xs tracking-wide">Online · Todo o Brasil e mundo</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href={CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase rounded-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                >
                  <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full">
                    Agendar Consulta
                    <span className="group-hover:translate-x-1 transition-transform duration-300 inline-flex">→</span>
                  </span>
                  <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 z-0 transition-opacity duration-300" style={{mixBlendMode:'overlay'}} />
                </a>
                <a
                  href="#sobre"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/15 text-white/50 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-300 text-sm tracking-widest uppercase rounded-md"
                >
                  Conheça meu trabalho
                </a>
              </div>
            </motion.div>

            {/* Desktop: full cutout photo */}
            <motion.div
              className="hidden lg:block relative flex-shrink-0 self-end"
              style={{ width: 380, marginBottom: 0 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Glow behind photo */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
                  filter: "blur(40px)",
                }}
              />

              {/* Name badge — floats bottom-left */}
              <div className="absolute bottom-6 -left-6 bg-[#0A0A0A]/90 border border-[#D4AF37]/20 px-4 py-3 z-20 backdrop-blur-sm">
                <p className="text-white font-bold text-sm">{CONFIG.nome}</p>
                <p className="text-[#D4AF37] text-xs tracking-widest uppercase">{CONFIG.crn}</p>
              </div>

              {/* Photo — cutout/png, no background, aligned to bottom */}
              <div
                className="relative"
                style={{
                  maskImage: "linear-gradient(to top, transparent 0%, black 18%)",
                  WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 18%)",
                }}
              >
                <Image
                  src={CONFIG.fotoHero}
                  alt={CONFIG.nome}
                  width={380}
                  height={520}
                  className="object-cover object-top w-full h-auto"
                  priority
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        className="relative z-10 flex justify-center pb-7"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-white/15 text-[10px] tracking-[0.3em] uppercase">Role para baixo</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.div>

    </section>
  )
}
