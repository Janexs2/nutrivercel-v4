"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"

const credenciais = [
  "13 anos de experiência em nutrição clínica funcional",
  "Mãe atípica — mãe do Frederico (TEA)",
  "Pós-graduada em TEA, TDAH e Seletividade Alimentar",
  "Formada na 1ª turma da 1ª pós do Brasil na área",
  "Mentoria internacional — Portugal",
  "Academia Nutrição e Autismo",
]

export function Sobre() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden pr-8">
        <span className="text-[10rem] md:text-[16rem] font-serif font-bold text-[#0F4C5C]/[0.03] leading-none select-none">
          JOICE
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Label */}
        <motion.div
          className="flex items-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-[11px] font-bold tracking-[0.3em] uppercase">
            Quem está por trás
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">

          {/* Photo col */}
          <motion.div
            className="w-[220px] sm:w-[280px] lg:w-[340px] flex-shrink-0 mx-auto lg:mx-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full border border-[#D4AF37]/20 pointer-events-none" />
              <div className="overflow-hidden bg-[#e8e3da] aspect-[3/4]">
                <Image
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  width={340}
                  height={453}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="bg-[#0F4C5C] px-5 py-4">
                <p className="text-white font-bold">{CONFIG.nome}</p>
                <p className="text-[#D4AF37] text-xs tracking-widest uppercase mt-0.5">{CONFIG.crn}</p>
              </div>
            </div>
          </motion.div>

          {/* Text col */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-block bg-[#D4AF37] text-[#0A0A0A] px-4 py-1.5 text-xs font-bold tracking-[0.25em] uppercase mb-6">
              MUITO PRAZER!
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#0A0A0A] uppercase leading-[0.95] mb-8">
              ME CHAMO<br />
              <span className="text-[#0F4C5C]">JOICE LIERMANN</span><br />
              MAZZINI.
            </h2>

            {/* Credentials */}
            <div className="mb-8">
              {credenciais.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 py-3 border-b border-[#f0ede6] last:border-0"
                >
                  <div className="w-5 h-5 bg-[#D4AF37] flex items-center justify-center flex-shrink-0 text-[#0A0A0A] text-[10px] font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-[#1a1a1a] text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="space-y-4 text-[#4a4a4a] text-sm md:text-base leading-relaxed">
              <p>
                Sou nutricionista clínica funcional há 13 anos, formada pela Universidade do Vale do Itajaí (UNIVALI), mãe atípica, pós-graduada em nutrição funcional e terapia alimentar no autismo (TEA), TDAH e Seletividade alimentar.
              </p>
              <p className="border-l-4 border-[#D4AF37] pl-4 text-[#0A0A0A] font-medium">
                Minha missão é ajudar famílias atípicas a encontrarem mais qualidade de vida através da alimentação e da nutrição funcional personalizada.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
