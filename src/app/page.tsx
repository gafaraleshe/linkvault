"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe, BarChart3, Link2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Layers,
    title: "Curated Collections",
    description:
      "Organise your product picks into themed kits — camera gear, desk setup, kitchen essentials, and more.",
  },
  {
    icon: Link2,
    title: "Any Affiliate Network",
    description:
      "Amazon Associates, Impact, CJ, ShareASale, Awin, LTK — add links from any network, never locked in.",
  },
  {
    icon: Globe,
    title: "Smart Geo-Routing",
    description:
      "Auto-detect your visitor's country and route them to the correct regional affiliate link.",
  },
  {
    icon: BarChart3,
    title: "Click Analytics",
    description:
      "Track clicks per product, per collection — see which countries your audience shops from.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold text-stone-900">LinkVault</span>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            Sign in
          </Link>
          <Link href="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl px-6 pt-20 pb-16 text-center"
      >
        <span className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
          Your product storefront, perfected
        </span>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-stone-900 sm:text-5xl lg:text-6xl">
          Share what you love.
          <br />
          <span className="text-gold">Earn from every click.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-stone-600">
          Build a beautiful storefront for your product recommendations. Add
          affiliate links from any network, and let LinkVault route every
          visitor to the right regional link — automatically.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/signup">
            <Button size="lg">
              Create Your Storefront
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Example storefront preview */}
      <section className="mx-auto max-w-2xl px-6 pb-16">
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-8 shadow-lg">
          <div className="text-center">
            <div className="mx-auto mb-3 h-14 w-14 rounded-full bg-stone-200" />
            <h3 className="font-bold text-stone-900">@creator</h3>
            <p className="mt-1 text-sm text-stone-500">
              Tech reviewer & photographer
            </p>
          </div>
          <div className="mt-6 space-y-3">
            {["My Camera Gear", "Desk Setup", "Travel Essentials"].map(
              (name) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded-xl border border-stone-100 px-4 py-3"
                >
                  <span className="text-sm font-medium text-stone-700">
                    {name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-stone-300" />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold text-stone-900">
          Everything you need to monetise your recommendations
        </h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="rounded-xl border border-stone-200 bg-white p-6"
            >
              <feature.icon className="mb-3 h-8 w-8 text-gold" />
              <h3 className="mb-2 font-semibold text-stone-900">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-stone-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-stone-900">
          Ready to build your storefront?
        </h2>
        <p className="mt-4 text-stone-600">
          Free forever. No credit card required.
        </p>
        <Link href="/signup">
          <Button size="lg" className="mt-6">
            Get Started for Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-8 text-center">
        <p className="text-sm text-stone-400">
          &copy; {new Date().getFullYear()} LinkVault. Built for creators.
        </p>
      </footer>
    </div>
  );
}
