import React from "react";
import { Link } from "react-router-dom";
import {
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
  YouTubeIcon,
  WhatsAppIcon,
  MailIcon,
  ArrowRightIcon,
  MoneyIcon,
} from "@/components/icons/SocialIcons";

const PROFILE_IMG =
  "https://lh3.googleusercontent.com/d/1LRCPLtd5KMYISHkdnsMKi2vceWmKTctC=w800";
const GLOBE_IMG =
  "https://lh3.googleusercontent.com/d/1sRtkCgtHMOzEkRmelMrWwyrCGwJTzUzD=w800";
const MIND7_IMG =
  "https://customer-assets.emergentagent.com/job_link-in-bio-7/artifacts/ul2ff3pv_images.png";
const PROMOS_IMG =
  "https://customer-assets-gfyr7b9c.emergentagent.net/job_link-in-bio-7/artifacts/5be2855427b3209a_IMG_2025.PNG";
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/DlOi71ILIAW2uceJUbeKll?s=cl&p=i&iam=2";

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/davylevy_/",
    icon: InstagramIcon,
    testid: "social-instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/199GHz5Ymc/?mibextid=wwXIfr",
    icon: FacebookIcon,
    testid: "social-facebook",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@davytech_",
    icon: TikTokIcon,
    testid: "social-tiktok",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@DavyLevyTech",
    icon: YouTubeIcon,
    testid: "social-youtube",
  },
  {
    name: "WhatsApp",
    href: WHATSAPP_GROUP_URL,
    icon: WhatsAppIcon,
    testid: "social-whatsapp",
  },
];

const DarkCardLink = ({
  to,
  href,
  external,
  title,
  description,
  ctaLabel,
  rightSlot,
  testid,
}) => {
  const content = (
    <article
      data-testid={testid}
      className="card-press relative overflow-hidden rounded-[24px] site-panel text-white p-5 sm:p-6 flex items-stretch gap-4 sm:gap-5 fade-up"
    >
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h3 className="text-[18px] sm:text-[19px] font-bold leading-tight tracking-tight">
            {title}
          </h3>
          <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-snug text-zinc-400 pr-1">
            {description}
          </p>
        </div>
        <div className="mt-4">
          <span
            data-testid={`${testid}-cta`}
            className="cta-pill inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-blue-600 text-white text-[12.5px] sm:text-[13px] font-semibold px-4 py-2.5 leading-none"
          >
            {ctaLabel}
            <ArrowRightIcon size={14} />
          </span>
        </div>
      </div>
      <div className="shrink-0 self-center">{rightSlot}</div>
    </article>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block no-underline"
      >
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className="block no-underline">
      {content}
    </Link>
  );
};

const ImageBox = ({ src, alt }) => (
  <div className="w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-2xl bg-zinc-900 overflow-hidden ring-1 ring-white/5 flex items-center justify-center">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover"
    />
  </div>
);

const IconBox = ({ children, bg = "bg-zinc-800" }) => (
  <div
    className={`w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-2xl ${bg} ring-1 ring-white/5 flex items-center justify-center`}
  >
    {children}
  </div>
);

export default function LinkInBio() {
  return (
    <div className="page-shell">
      <main className="page-inner" data-testid="link-in-bio-page">
        {/* Header */}
        <header className="flex flex-col items-center text-center fade-up">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-blue-500/40 via-sky-400/20 to-emerald-400/20 blur-md" />
            <img
              data-testid="profile-photo"
              src={PROFILE_IMG}
              alt="Davy Levy"
              referrerPolicy="no-referrer"
              style={{ objectPosition: "50% 22%" }}
              className="relative w-[128px] h-[128px] rounded-full object-cover ring-4 ring-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]"
            />
          </div>

          <h1
            data-testid="profile-name"
            className="mt-5 text-[26px] sm:text-[28px] font-extrabold tracking-tight text-white"
          >
            Davy Levy
          </h1>
          <p
            data-testid="profile-bio"
            className="mt-1.5 text-[14px] sm:text-[14.5px] leading-snug text-slate-300 max-w-[320px]"
          >
            Estrategista Digital. Ajudo você a proteger seus dados e sua
            privacidade.
          </p>

          {/* Social row */}
          <nav
            aria-label="Redes sociais"
            className="mt-5 flex items-center justify-center gap-3"
          >
            {SOCIALS.map(({ name, href, icon: Icon, testid }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                data-testid={testid}
                className="social-icon-btn flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-zinc-50 ring-1 ring-black/5 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.25)]"
              >
                <Icon size={22} />
              </a>
            ))}
          </nav>
        </header>

        {/* Cards */}
        <section className="mt-8 flex flex-col gap-4">
          {/* Card 0 — GRUPO DE PROMOÇÕES */}
          <DarkCardLink
            to="/promocoes"
            title="GRUPO DE PROMOÇÕES"
            description="Nossa IA garimpa as melhores ofertas e cupons da internet 24h por dia."
            ctaLabel="Acessar"
            testid="card-promos"
            rightSlot={
              <div className="w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-2xl bg-zinc-900 ring-1 ring-white/5 flex items-center justify-center overflow-hidden">
                <img
                  src={PROMOS_IMG}
                  alt="Levy Promos"
                  className="w-[96%] h-[96%] object-contain"
                  loading="lazy"
                />
              </div>
            }
          />

          <DarkCardLink to="/loja" title="MINHA LOJA" description="Meus achados favoritos, organizados para você." ctaLabel="Explorar produtos" testid="card-loja" rightSlot={<IconBox><span aria-hidden="true" className="text-5xl">🛍️</span></IconBox>} />

          <DarkCardLink to="/hub-capture" title="HUB CAPTURE" description="Conheça projetos remunerados para gravar sua rotina." ctaLabel="Saiba como funciona" testid="card-hub-capture" rightSlot={<IconBox bg="bg-black overflow-hidden"><img src="/hub-capture.webp" alt="Hub Capture" className="w-full h-full object-cover object-center" /></IconBox>} />

          <DarkCardLink
            to="/carteirinha"
            title="CARTEIRINHA DE ESTUDANTE"
            description="Veja o passo a passo e os links para solicitar sua carteirinha."
            ctaLabel="Ver como fazer"
            testid="card-carteirinha"
            rightSlot={<IconBox><span aria-hidden="true" className="text-5xl">🎓</span></IconBox>}
          />

          <DarkCardLink
            to="/kiva-ai"
            title="KIVA AI"
            description="Crie vídeos publicitários para divulgar e vender seus produtos utilizando inteligência artificial."
            ctaLabel="Acessar"
            testid="card-kiva"
            rightSlot={<ImageBox src="/kiva-logo.png" alt="KIVA AI" />}
          />

          {/* Card 1 — TV GRÁTIS */}
          <DarkCardLink
            external
            href="https://famelack.com/tv/br"
            title="TV GRÁTIS"
            description="Assista TV aberta de qualquer país, bastando apenas ter acesso a internet."
            ctaLabel="Acessar Famelack"
            testid="card-tv"
            rightSlot={<ImageBox src={GLOBE_IMG} alt="Globo TV grátis" />}
          />

          {/* Card 2 — MIND7 */}
          <DarkCardLink
            external
            href="https://mind-7.org/?r=DAVYLEVY_"
            title="MIND7"
            description="Descubra informações de qualquer pessoa."
            ctaLabel="Acessar Mind7"
            testid="card-mind7"
            rightSlot={
              <div className="w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-2xl bg-white ring-1 ring-white/5 flex items-center justify-center overflow-hidden">
                <img
                  src={MIND7_IMG}
                  alt="MIND7"
                  className="w-[82%] h-[82%] object-contain"
                  loading="lazy"
                />
              </div>
            }
          />

          {/* Card 3 — APPS PARA RENDA EXTRA */}
          <DarkCardLink
            to="/apps"
            title="APPS PARA RENDA EXTRA"
            description="Ganhe uma grana usando os melhores apps de freela e trampo por conta."
            ctaLabel="Ver apps"
            testid="card-apps"
            rightSlot={
              <IconBox bg="bg-gradient-to-br from-emerald-500/15 to-emerald-500/5">
                <MoneyIcon size={44} className="text-emerald-400" />
              </IconBox>
            }
          />

          {/* Card 4 — MEUS VÍDEOS */}
          <DarkCardLink
            to="/videos"
            title="MEUS VÍDEOS"
            description="Reels organizados por categoria + ferramentas usadas em cada tutorial."
            ctaLabel="Ver vídeos"
            testid="card-videos"
            rightSlot={
              <IconBox bg="bg-white/95">
                <InstagramIcon size={56} />
              </IconBox>
            }
          />
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center gap-3">
          <p className="text-[12px] text-slate-400">Apenas para parcerias</p>
          <a
            href="mailto:parceriasdavytech@gmail.com"
            data-testid="partnership-email"
            className="inline-flex items-center gap-2 text-[12.5px] text-slate-300 hover:text-white"
          >
            <MailIcon size={14} />
            parceriasdavytech@gmail.com
          </a>
          <p className="mt-3 text-[11px] text-zinc-400">
            © {new Date().getFullYear()} Davy Levy
          </p>
        </footer>
      </main>
    </div>
  );
}
