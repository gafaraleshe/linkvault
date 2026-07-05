"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Collection } from "@/types";
import { ChevronRight } from "lucide-react";

export function CollectionCard({
  collection,
  username,
}: {
  collection: Collection;
  username: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
    >
      <Link
        href={`/${username}/${collection.slug}`}
        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
      >
        <div className="flex items-center gap-4">
          {collection.coverImageUrl && (
            <img
              src={collection.coverImageUrl}
              alt={collection.title}
              className="h-14 w-14 rounded-lg object-cover"
            />
          )}
          <div>
            <h3 className="font-semibold text-slate-900">{collection.title}</h3>
            {collection.description && (
              <p className="mt-0.5 text-sm text-slate-500">
                {collection.description}
              </p>
            )}
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-slate-300" />
      </Link>
    </motion.div>
  );
}
