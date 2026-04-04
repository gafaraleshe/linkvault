"use client";

import { motion } from "framer-motion";
import type { User } from "@/types";

export function StorefrontProfile({ user }: { user: User }) {
  const socialLinks = user.socialLinks as Record<string, string> | null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {user.avatarUrl && (
        <img
          src={user.avatarUrl}
          alt={user.displayName}
          className="mx-auto mb-4 h-20 w-20 rounded-full object-cover ring-2 ring-stone-200"
        />
      )}
      <h1 className="text-2xl font-bold text-stone-900">{user.displayName}</h1>
      {user.bio && (
        <p className="mx-auto mt-2 max-w-md text-stone-600">{user.bio}</p>
      )}
      {socialLinks && Object.values(socialLinks).some(Boolean) && (
        <div className="mt-3 flex justify-center gap-3">
          {socialLinks.instagram && (
            <a
              href={
                socialLinks.instagram.startsWith("http")
                  ? socialLinks.instagram
                  : `https://instagram.com/${socialLinks.instagram.replace("@", "")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-400 hover:text-stone-600"
            >
              Instagram
            </a>
          )}
          {socialLinks.youtube && (
            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-400 hover:text-stone-600"
            >
              YouTube
            </a>
          )}
          {socialLinks.tiktok && (
            <a
              href={
                socialLinks.tiktok.startsWith("http")
                  ? socialLinks.tiktok
                  : `https://tiktok.com/@${socialLinks.tiktok.replace("@", "")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-400 hover:text-stone-600"
            >
              TikTok
            </a>
          )}
          {socialLinks.twitter && (
            <a
              href={
                socialLinks.twitter.startsWith("http")
                  ? socialLinks.twitter
                  : `https://x.com/${socialLinks.twitter.replace("@", "")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-400 hover:text-stone-600"
            >
              Twitter
            </a>
          )}
          {socialLinks.website && (
            <a
              href={socialLinks.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-400 hover:text-stone-600"
            >
              Website
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
