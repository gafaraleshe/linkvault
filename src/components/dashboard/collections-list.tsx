"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, GripVertical, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Collection } from "@/types";
import { slugify } from "@/lib/utils";

export function CollectionsList({
  collections: initialCollections,
  userId,
}: {
  collections: Collection[];
  userId: string;
}) {
  const router = useRouter();
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        slug: slugify(title),
        userId,
      }),
    });
    if (res.ok) {
      setTitle("");
      setDescription("");
      setShowCreate(false);
      router.refresh();
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this collection and all its products?")) return;
    await fetch(`/api/collections/${id}`, { method: "DELETE" });
    router.refresh();
  };

  const handleTogglePublish = async (id: string, isPublished: boolean) => {
    await fetch(`/api/collections/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !isPublished }),
    });
    router.refresh();
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Collection
        </Button>
      </div>

      {initialCollections.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="text-slate-500">
            No collections yet. Create your first one!
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {initialCollections.map((collection) => (
            <Card
              key={collection.id}
              className="flex items-center gap-4 p-4"
            >
              <GripVertical className="h-5 w-5 shrink-0 cursor-grab text-slate-300" />
              <div className="flex-1">
                <Link
                  href={`/dashboard/collections/${collection.id}`}
                  className="font-medium text-slate-900 hover:text-violet-600"
                >
                  {collection.title}
                </Link>
                {collection.description && (
                  <p className="mt-0.5 text-sm text-slate-500">
                    {collection.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleTogglePublish(collection.id, collection.isPublished)
                  }
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-100"
                  title={collection.isPublished ? "Unpublish" : "Publish"}
                >
                  {collection.isPublished ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
                <Link
                  href={`/dashboard/collections/${collection.id}`}
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-100"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDelete(collection.id)}
                  className="rounded p-1.5 text-red-400 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="New Collection"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            id="title"
            label="Title"
            placeholder="e.g. My Camera Gear"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Textarea
            id="description"
            label="Description"
            placeholder="Optional description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
