"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import type { User } from "@/types";

export function ProfileSettings({ user }: { user: User }) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(user.displayName);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio || "");
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || "");
  const [instagram, setInstagram] = useState(
    (user.socialLinks as Record<string, string>)?.instagram || ""
  );
  const [youtube, setYoutube] = useState(
    (user.socialLinks as Record<string, string>)?.youtube || ""
  );
  const [tiktok, setTiktok] = useState(
    (user.socialLinks as Record<string, string>)?.tiktok || ""
  );
  const [twitter, setTwitter] = useState(
    (user.socialLinks as Record<string, string>)?.twitter || ""
  );
  const [website, setWebsite] = useState(
    (user.socialLinks as Record<string, string>)?.website || ""
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/user/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName,
        username,
        bio,
        avatarUrl,
        socialLinks: { instagram, youtube, tiktok, twitter, website },
      }),
    });
    setSaving(false);
    if (res.ok) {
      setMessage("Profile updated!");
      router.refresh();
    } else {
      const data = await res.json();
      setMessage(data.error || "Failed to update profile");
    }
  };

  return (
    <Card>
      <form onSubmit={handleSave} className="space-y-4">
        <Input
          id="displayName"
          label="Display Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
        <Input
          id="username"
          label="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
          }
          required
        />
        <Textarea
          id="bio"
          label="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell people about yourself..."
        />
        <Input
          id="avatarUrl"
          label="Avatar URL"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
          placeholder="https://..."
        />

        <div className="border-t border-slate-200 pt-4">
          <h3 className="mb-3 text-sm font-medium text-slate-700">
            Social Links
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              id="instagram"
              label="Instagram"
              placeholder="@handle"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
            />
            <Input
              id="youtube"
              label="YouTube"
              placeholder="Channel URL"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
            />
            <Input
              id="tiktok"
              label="TikTok"
              placeholder="@handle"
              value={tiktok}
              onChange={(e) => setTiktok(e.target.value)}
            />
            <Input
              id="twitter"
              label="Twitter/X"
              placeholder="@handle"
              value={twitter}
              onChange={(e) => setTwitter(e.target.value)}
            />
            <Input
              id="website"
              label="Website"
              placeholder="https://..."
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </Button>
          {message && (
            <span className="text-sm text-violet-600">{message}</span>
          )}
        </div>
      </form>
    </Card>
  );
}
