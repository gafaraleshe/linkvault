"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Link2,
  Layers,
  BarChart3,
  Wallet,
  ShieldCheck,
  Sparkles,
  Check,
  Star,
} from "lucide-react";
import {
  Container,
  Eyebrow,
  MButton,
  Pill,
  SectionHeading,
} from "@/components/marketing/primitives";
import { StorefrontMock } from "@/components/marketing/storefront-mock";

const networks = [
  "Amazon Associates",
  "Impact",
  "CJ Affiliate",
  "ShareASale",
  "Awin",
  "LTK",
  "Rakuten",
  "Skimlinks",
];

const features = [
  {
    icon: Globe,
    title: "Commission from every region",
    body: "Attach an affiliate link per country. LinkVault auto-detects each visitor and routes them to the link that pays where they shop — never lose an international sale again.",
  },
  {
    icon: Link2,
    title: "Every network, never locked in",
    body: "Amazon, Impact, CJ, ShareASale, Awin, LTK, or a plain direct link. Mix any network on any product — your links, your tags, your commission.",
  },
  {
    icon: Layers,
    title: "Curated collections",
    body: "Group your picks into shoppable kits — camera gear, desk setup, skincare shelf — each with its own clean, fast public page.",
  },
  {
    icon: BarChart3,
    title: "Analytics that pay off",
    body: "Track clicks per product and per collection, and see exactly which countries your audience buys from, so you know what to promote next.",
  },
  {
    icon: Wallet,
    title: "Keep 100% of what you earn",
    body: "No markups, no link skimming, no cut of your commission. LinkVault routes the click and gets out of the way.",
  },
  {
    icon: ShieldCheck,
    title: "Yours, not rented",
    body: "Own your storefront and your audience. Import from a closing platform in minutes and keep every link in one place you control.",
  },
];

const stats = [
  { value: "1 link", label: "For your entire audience" },
  { value: "13+", label: "Regions routed automatically" },
  { value: "0%", label: "Cut taken from your commission" },
  { value: "< 5 min", label: "To migrate and go live" },
];

const testimonials = [
  {
    quote:
      "Half my followers are outside the US. LinkVault finally pays me on all of them — my affiliate income jumped the first month.",
    name: "Maya R.",
    role: "Tech & lifestyle creator",
  },
  {
    quote:
      "Kit shutting down was a scare. I imported everything into LinkVault in an afternoon and it looks better than before.",
    name: "Devon K.",
    role: "Photography YouTuber",
  },
  {
    quote:
      "One page, every network, and I can finally see which countries actually convert. This is what a storefront should be.",
    name: "Priya S.",
    role: "Home & kitchen reviewer",
  },
];

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Creators", href: "#creators" },
];

function Wordmark() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--mkt-ink)]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--mkt-primary)] text-[13px] font-bold text-white">
        <Layers className="h-3.5 w-3.5" />
      </span>
      LinkVault
    </Link>
  );
}

export default function Landing() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: reduce ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className="mkt min-h-screen">
      {/* ===== Nav ===== */}
      <header className="sticky top-0 z-50 border-b border-[var(--mkt-hairline-soft)] bg-[var(--mkt-canvas)]/80 backdrop-blur-xl">
        <Container className="flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Wordmark />
            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-[14px] text-[var(--mkt-ink-subtle)] transition-colors hover:text-[var(--mkt-ink)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <MButton variant="ghost" size="sm" href="/login">
              Sign in
            </MButton>
            <MButton variant="primary" size="sm" href="/signup">
              Get started
            </MButton>
          </div>
        </Container>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="mkt-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.55), transparent 70%)",
          }}
        />
        <Container className="relative pt-20 pb-16 sm:pt-28">
          <motion.div
            className="flex flex-col items-center text-center"
            {...rise(0)}
          >
            <Pill className="mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[var(--mkt-primary-hover)]" />
              Kit.co is shutting down — bring your storefront home
            </Pill>
            <h1 className="mkt-display max-w-[18ch] text-[clamp(40px,7vw,80px)] text-[var(--mkt-ink)]">
              All your affiliate links, earning everywhere
            </h1>
            <p className="mt-6 max-w-[56ch] text-[clamp(17px,2vw,20px)] leading-relaxed text-[var(--mkt-ink-subtle)]">
              LinkVault is the storefront for influencers. Collect every
              affiliate link in one page, and let smart geo-routing send each
              visitor to the right regional link — so you get paid no matter
              where your audience shops.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <MButton size="lg" href="/signup">
                Create your storefront
                <ArrowRight className="h-4 w-4" />
              </MButton>
              <MButton variant="secondary" size="lg" href="/login">
                Sign in
              </MButton>
            </div>
            <div className="mt-5 flex items-center gap-2 text-[13px] text-[var(--mkt-ink-tertiary)]">
              <Check className="h-3.5 w-3.5 text-[var(--mkt-success)]" />
              Free to start
              <span className="mx-1 h-1 w-1 rounded-full bg-[var(--mkt-hairline-strong)]" />
              No cut of your commission
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto mt-16 max-w-[1000px]"
            {...rise(0.15)}
          >
            <div
              className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[32px] opacity-40 blur-[100px]"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 0%, rgba(124,58,237,0.4), transparent 70%)",
              }}
            />
            <StorefrontMock />
          </motion.div>
        </Container>
      </section>

      {/* ===== Network marquee ===== */}
      <section className="border-y border-[var(--mkt-hairline-soft)] py-12">
        <Container>
          <p className="text-center text-[13px] text-[var(--mkt-ink-tertiary)]">
            Works with every affiliate network you already use
          </p>
          <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="mkt-marquee-track flex w-max items-center gap-14">
              {[...networks, ...networks].map((name, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap text-[18px] font-semibold tracking-tight text-[var(--mkt-mock-ink-3)]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ===== Feature grid ===== */}
      <section id="features" className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Everything you need"
            title="Built to earn you more than a link-in-bio"
            description="Everything the closing platforms did, plus the one thing they never solved — getting you paid on international traffic."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.05 }}
                className="mkt-panel group rounded-xl p-6 transition-[colors,transform] duration-300 hover:-translate-y-1 hover:border-[var(--mkt-hairline-strong)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--mkt-hairline)] bg-[var(--mkt-surface-2)] text-[var(--mkt-primary-hover)] transition-colors group-hover:border-[var(--mkt-primary)]/40">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[18px] font-medium tracking-tight text-[var(--mkt-ink)]">
                  {f.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--mkt-ink-subtle)]">
                  {f.body}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== Spotlight: geo-routing ===== */}
      <section id="how" className="py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mkt-display mt-4 text-[clamp(28px,4vw,42px)] text-[var(--mkt-ink)]">
                One product. Every region. The right link, automatically.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[var(--mkt-ink-subtle)]">
                Add a product once and paste an affiliate link for each country.
                When a follower clicks, LinkVault reads their region and forwards
                them to the matching link — falling back to a worldwide default
                so a sale is never lost.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Automatic country detection at the edge",
                  "Per-region links across any network",
                  "Every click logged by country for analytics",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-[var(--mkt-ink-muted)]"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--mkt-primary)]/15">
                      <Check className="h-3 w-3 text-[var(--mkt-primary-hover)]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <MButton variant="secondary" href="/signup">
                  Start building
                  <ArrowRight className="h-4 w-4" />
                </MButton>
              </div>
            </div>
            <motion.div {...reveal}>
              <StorefrontMock />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ===== Stats band ===== */}
      <section className="border-y border-[var(--mkt-hairline-soft)] py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.05 }}
                className="text-center"
              >
                <span className="mkt-display block text-[clamp(32px,5vw,48px)] text-[var(--mkt-ink)]">
                  {s.value}
                </span>
                <div className="mt-2 text-[14px] text-[var(--mkt-ink-subtle)]">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== Testimonials ===== */}
      <section id="creators" className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Loved by creators"
            title="The storefront creators actually own"
          />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.05 }}
                className="mkt-panel flex flex-col rounded-xl p-7"
              >
                <div className="flex gap-0.5 text-[var(--mkt-primary-hover)]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-[var(--mkt-ink-muted)]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--mkt-primary)] to-[var(--mkt-primary-hover)] text-[13px] font-semibold text-white">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[var(--mkt-ink)]">
                      {t.name}
                    </div>
                    <div className="text-[12px] text-[var(--mkt-ink-tertiary)]">
                      {t.role}
                    </div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== CTA banner ===== */}
      <section className="pb-28">
        <Container>
          <div
            className="relative overflow-hidden rounded-[24px] border border-[var(--mkt-hairline-strong)] px-8 py-16 text-center sm:px-16"
            style={{ backgroundColor: "var(--mkt-surface-1)" }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(60% 120% at 50% 0%, rgba(124,58,237,0.35), transparent 70%)",
              }}
            />
            <div className="relative">
              <h2 className="mkt-display mx-auto max-w-[18ch] text-[clamp(28px,4.5vw,46px)] text-[var(--mkt-ink)]">
                Own your storefront. Earn everywhere.
              </h2>
              <p className="mx-auto mt-4 max-w-[52ch] text-[17px] text-[var(--mkt-ink-subtle)]">
                Set it up in minutes, keep every penny of commission, and never
                lose an international sale again. Free to start.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <MButton size="lg" href="/signup">
                  Create your storefront
                  <ArrowRight className="h-4 w-4" />
                </MButton>
                <MButton variant="secondary" size="lg" href="/login">
                  Sign in
                </MButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-[var(--mkt-hairline-soft)] py-10">
        <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Wordmark />
          <span className="text-[12px] text-[var(--mkt-ink-tertiary)]">
            © {new Date().getFullYear()} LinkVault — a Gaffy Studios product.
            Built for creators.
          </span>
        </Container>
      </footer>
    </div>
  );
}
