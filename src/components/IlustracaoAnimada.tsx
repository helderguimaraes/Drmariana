/**
 * Ilustração animada — a troca do dente.
 *
 * Uma boca com dentes bons e um dente feio e velho no meio: a mão da
 * dentista tira o dente feio com o instrumento e outra mão coloca um
 * dente novo e brilhante no lugar. Animação em loop, só com CSS.
 */
export default function IlustracaoAnimada() {
  return (
    <section aria-label="Animação: troca do dente" className="bg-mint-50 py-16">
      <style>{`
        .anim-dente { transform-box: fill-box; transform-origin: center; }
        .anim-mao-tira { animation: mao-tira 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .anim-dente-ruim { animation: dente-ruim 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .anim-mao-nova { animation: mao-nova 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .anim-dente-novo { animation: dente-novo 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .anim-brilho { animation: brilho 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .anim-flutuar { animation: flutuar 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        @keyframes mao-tira {
          0% { transform: translate(0, -160px); opacity: 0; }
          6% { opacity: 1; }
          14% { transform: translate(0, 0); opacity: 1; }
          42% { transform: translate(14px, -210px) rotate(6deg); opacity: 1; }
          50% { transform: translate(14px, -210px) rotate(6deg); opacity: 0; }
          92% { transform: translate(0, -160px); opacity: 0; }
          100% { transform: translate(0, -160px); opacity: 1; }
        }
        @keyframes dente-ruim {
          0% { transform: translate(0, 0); opacity: 1; }
          14% { transform: translate(0, 0); opacity: 1; }
          42% { transform: translate(14px, -210px) rotate(6deg); opacity: 1; }
          50% { transform: translate(14px, -210px) rotate(6deg); opacity: 0; }
          92% { transform: translate(0, 0); opacity: 0; }
          100% { transform: translate(0, 0); opacity: 1; }
        }
        @keyframes mao-nova {
          0% { transform: translate(-30px, -260px); opacity: 0; }
          52% { transform: translate(-30px, -260px); opacity: 0; }
          58% { opacity: 1; }
          72% { transform: translate(0, 0); opacity: 1; }
          88% { transform: translate(0, 0); opacity: 1; }
          96% { transform: translate(0, 0); opacity: 0; }
          100% { transform: translate(-30px, -260px); opacity: 0; }
        }
        @keyframes dente-novo {
          0% { transform: translate(0, -260px); opacity: 0; }
          52% { transform: translate(0, -260px); opacity: 0; }
          58% { opacity: 1; }
          72% { transform: translate(0, 0); opacity: 1; }
          88% { transform: translate(0, 0); opacity: 1; }
          96% { transform: translate(0, 0); opacity: 0; }
          100% { transform: translate(0, -260px); opacity: 0; }
        }
        @keyframes brilho {
          0%, 60% { opacity: 0; transform: scale(0.4) rotate(0deg); }
          72% { opacity: 1; transform: scale(1.15) rotate(20deg); }
          84% { opacity: 0; transform: scale(0.6) rotate(40deg); }
          100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
        }
        @keyframes flutuar {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-mint-700 uppercase">
          Veja como funciona
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-cacau-900">
          Do dente cansado ao sorriso novo
        </h2>
        <p className="mt-3 text-lg text-cacau-500">
          O dente feio e velho sai, e um dente novo e brilhante entra no lugar.
        </p>
        <svg
          viewBox="0 0 800 560"
          role="img"
          aria-label="Animação: mãos de dentista tirando um dente feio e colocando um dente novo na boca"
          className="mx-auto mt-8 w-full max-w-2xl"
        >
          <defs>
            <path
              id="dente"
              d="M50 8 C70 8 84 22 84 40 C84 56 76 62 72 78 C68 94 64 96 58 96 C52 96 52 82 50 74 C48 82 48 96 42 96 C36 96 32 94 28 78 C24 62 16 56 16 40 C16 22 30 8 50 8 Z"
            />
            <path
              id="brilho-estrela"
              d="M20 0 L25 15 L40 20 L25 25 L20 40 L15 25 L0 20 L15 15 Z"
            />
          </defs>

          {/* fundo suave */}
          <circle cx="400" cy="290" r="245" fill="#EAF6F1" />
          <circle cx="400" cy="290" r="245" fill="none" stroke="#D3EBE1" strokeWidth="2" />

          {/* enfeites flutuando */}
          <g className="anim-flutuar" fill="#E5A3A3">
            <circle cx="120" cy="130" r="7" />
            <circle cx="690" cy="120" r="7" />
          </g>
          <g className="anim-flutuar" style={{ animationDelay: '1.2s' }} fill="#57A184">
            <path d="M95 200 q18 -22 38 -6 q-16 24 -38 6 Z" />
            <path d="M690 210 q18 -22 38 -6 q-16 24 -38 6 Z" />
          </g>
          <g className="anim-flutuar" style={{ animationDelay: '0.6s' }} fill="#F2C94C">
            <use href="#brilho-estrela" x="110" y="330" transform="translate(110 330) scale(0.7)" />
            <use href="#brilho-estrela" x="660" y="350" transform="translate(660 350) scale(0.7)" />
          </g>

          {/* boca */}
          <g>
            <ellipse cx="400" cy="300" rx="250" ry="130" fill="#D96C6C" />
            <ellipse cx="400" cy="305" rx="215" ry="105" fill="#6E3527" />
            <path
              d="M290 375 Q400 335 510 375 Q475 405 400 405 Q325 405 290 375 Z"
              fill="#E88A8A"
            />
            {/* dentes bons de cima */}
            <g fill="#FFFFFF" stroke="#D8E8E0" strokeWidth="1.5">
              <use href="#dente" transform="translate(206 262) scale(0.85)" />
              <use href="#dente" transform="translate(284 222) scale(0.85)" />
              <use href="#dente" transform="translate(440 222) scale(0.85)" />
              <use href="#dente" transform="translate(518 262) scale(0.85)" />
            </g>
          </g>

          {/* dente feio e velho (no meio) */}
          <g className="anim-dente-ruim">
            <use href="#dente" transform="translate(362 210) scale(0.85)" fill="#B08A5A" />
            <g stroke="#7A5A34" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M390 238 L402 262 L394 278" />
              <path d="M418 234 L410 250" />
            </g>
            <circle cx="410" cy="228" r="6" fill="#7A5A34" />
            <path d="M388 282 q14 8 28 0" stroke="#7A5A34" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>

          {/* mão com o instrumento tirando o dente feio */}
          <g className="anim-mao-tira">
            {/* instrumento (pinça) — sai por baixo da mão */}
            <g stroke="#7C828C" strokeWidth="8" strokeLinecap="round">
              <path d="M404 118 L398 212" />
              <path d="M426 118 L414 212" />
            </g>
            {/* mão com luva segurando a pinça */}
            <g transform="rotate(-4 420 90)" fill="#57A184">
              <rect x="368" y="22" width="104" height="34" rx="14" fill="#FFFFFF" stroke="#D3EBE1" strokeWidth="2" />
              <rect x="368" y="38" width="104" height="56" rx="22" />
              <rect x="376" y="88" width="18" height="34" rx="9" />
              <rect x="398" y="88" width="18" height="34" rx="9" />
              <rect x="420" y="88" width="18" height="34" rx="9" />
              <rect x="442" y="88" width="18" height="34" rx="9" />
              <ellipse cx="360" cy="92" rx="14" ry="10" transform="rotate(-30 360 92)" />
            </g>
          </g>

          {/* mão colocando o dente novo */}
          <g className="anim-mao-nova">
            <g transform="rotate(10 378 200)" fill="#57A184">
              <rect x="330" y="142" width="104" height="34" rx="14" fill="#FFFFFF" stroke="#D3EBE1" strokeWidth="2" />
              <rect x="330" y="158" width="104" height="56" rx="22" />
              <rect x="338" y="208" width="18" height="34" rx="9" />
              <rect x="360" y="208" width="18" height="34" rx="9" />
              <rect x="382" y="208" width="18" height="34" rx="9" />
              <rect x="404" y="208" width="18" height="34" rx="9" />
              <ellipse cx="322" cy="212" rx="14" ry="10" transform="rotate(30 322 212)" />
            </g>
          </g>

          {/* dente novo e brilhante */}
          <g className="anim-dente-novo">
            <use href="#dente" transform="translate(362 210) scale(0.85)" fill="#FFFFFF" stroke="#D8E8E0" strokeWidth="1.5" />
            <path d="M386 234 q6 14 2 26" stroke="#EAF6F1" strokeWidth="6" strokeLinecap="round" fill="none" />
          </g>

          {/* brilho do dente novo */}
          <g className="anim-brilho" fill="#F2C94C">
            <use href="#brilho-estrela" transform="translate(448 226) scale(1)" />
            <use href="#brilho-estrela" transform="translate(330 230) scale(0.7)" />
          </g>
        </svg>
      </div>
    </section>
  )
}
