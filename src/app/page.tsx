"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  BarChart3,
  Link2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Globe,
    title: "Commission from every region",
    description:
      "One product, many storefronts. LinkVault auto-detects each visitor's country and routes them to your matching regional affiliate link — so you earn whether they shop from New York, London, or Tokyo.",
  },
  {
    icon: Link2,
    title: "Every network, never locked in",
    description:
      "Amazon Associates, Impact, CJ, ShareASale, Awin, LTK, or a plain direct link — mix any network on any product. Your links, your tags, your commission.",
  },
  {
    icon: Layers,
    title: "Curated collections",
    description:
      "Group your picks into shoppable kits — camera gear, desk setup, skincare shelf — each with its own clean, fast public page.",
  },
  {
    icon: BarChart3,
    title: "Analytics that pay off",
    description:
      "See clicks per product and per collection, and which countries your audience buys from — so you know exactly what to promote next.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const steps = [
  {
    n: "01",
    title: "Claim your handle",
    body: "Grab linkvault.app/you and make it the only link in your bio.",
  },
  {
    n: "02",
    title: "Add products & links",
    body: "Drop in your recommendations and paste an affiliate link per region.",
  },
  {
    n: "03",
    title: "Earn everywhere",
    body: "We route every visitor to the right link and track every click.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-white">
              <Layers className="h-4 w-4" />
            </span>
            LinkVault
          </span>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Sign in
            </Link>
            <Link href="/signup">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-brand-wash">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl px-6 pt-20 pb-16 text-center"
        >
          <Link
            href="/signup"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 transition-colors hover:bg-brand-100"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Kit.co is shutting down — bring your storefront home
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            All your affiliate links.
            <br />
            <span className="text-gradient-brand">Commission everywhere.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            LinkVault is the storefront for influencers. Collect every
            affiliate link in one beautiful page, and let smart geo-routing send
            each visitor to the right regional link — so you get paid no matter
            where your audience shops.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup">
              <Button size="lg">
                Create your storefront
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign in
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Free to start · No credit card · Keep 100% of your commission
          </p>
        </motion.div>

        {/* Example storefront preview */}
        <div className="mx-auto max-w-md px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-brand-600/5"
          >
            <div className="text-center">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white">
                C
              </div>
              <h3 className="font-bold text-slate-900">@creator</h3>
              <p className="mt-1 text-sm text-slate-500">
                Tech reviewer & photographer
              </p>
            </div>
            <div className="mt-6 space-y-3">
              {["My Camera Gear", "Desk Setup", "Travel Essentials"].map(
                (name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 transition-colors hover:border-brand-200 hover:bg-brand-50/50"
                  >
                    <span className="text-sm font-medium text-slate-700">
                      {name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-400" />
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Why LinkVault
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built to earn you more than a link-in-bio
          </h2>
          <p className="mt-4 text-slate-600">
            Everything Kit did, plus the one thing it never solved — getting you
            paid on international traffic.
          </p>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid gap-6 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Live in three steps
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-sm font-semibold text-brand-600">
                  {s.n}
                </span>
                <h3 className="mt-3 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="rounded-3xl border border-brand-100 bg-gradient-to-b from-brand-50 to-white px-6 py-16">
          <ShieldCheck className="mx-auto h-10 w-10 text-brand-600" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ready to own your storefront?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-slate-600">
            Set it up in minutes, keep every penny of commission, and never lose
            an international sale again.
          </p>
          <Link href="/signup">
            <Button size="lg" className="mt-8">
              Get started for free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-slate-500 sm:flex-row">
          <span className="flex items-center gap-2 font-semibold text-slate-700">
            <span className="grid h-5 w-5 place-items-center rounded bg-brand-600 text-white">
              <Layers className="h-3 w-3" />
            </span>
            LinkVault
          </span>
          <p>
            &copy; {new Date().getFullYear()} LinkVault — a Gaffy Studios
            product. Built for creators.
          </p>
        </div>
      </footer>
    </div>
  );
}
