"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.a
      href={`/api/click/${product.id}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-16 w-16 rounded-lg object-cover"
        />
      )}
      <div className="flex-1">
        <h3 className="font-medium text-slate-900">{product.title}</h3>
        {product.description && (
          <p className="mt-0.5 text-sm text-slate-500">{product.description}</p>
        )}
        {product.priceHint && (
          <p className="mt-0.5 font-mono text-sm text-violet-600">
            {product.priceHint}
          </p>
        )}
      </div>
      <ExternalLink className="h-4 w-4 shrink-0 text-slate-300" />
    </motion.a>
  );
}
