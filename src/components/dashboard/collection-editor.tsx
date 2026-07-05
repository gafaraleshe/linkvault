"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, GripVertical } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import type { Collection, ProductWithLinks } from "@/types";
import { REGIONS, AFFILIATE_NETWORKS } from "@/lib/constants";

export function CollectionEditor({
  collection,
  products: initialProducts,
  userId,
}: {
  collection: Collection;
  products: ProductWithLinks[];
  userId: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(collection.title);
  const [description, setDescription] = useState(collection.description || "");
  const [saving, setSaving] = useState(false);

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [productTitle, setProductTitle] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImageUrl, setProductImageUrl] = useState("");
  const [addingProduct, setAddingProduct] = useState(false);

  const [editingLinks, setEditingLinks] = useState<string | null>(null);
  const [linkRegion, setLinkRegion] = useState("default");
  const [linkUrl, setLinkUrl] = useState("");
  const [linkNetwork, setLinkNetwork] = useState("");

  const handleSave = async () => {
    setSaving(true);
    await fetch(`/api/collections/${collection.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    setSaving(false);
    router.refresh();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingProduct(true);
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        collectionId: collection.id,
        userId,
        title: productTitle,
        description: productDescription,
        priceHint: productPrice,
        imageUrl: productImageUrl,
      }),
    });
    setProductTitle("");
    setProductDescription("");
    setProductPrice("");
    setProductImageUrl("");
    setShowAddProduct(false);
    setAddingProduct(false);
    router.refresh();
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${productId}`, { method: "DELETE" });
    router.refresh();
  };

  const handleAddLink = async (productId: string) => {
    await fetch("/api/affiliate-links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        region: linkRegion,
        url: linkUrl,
        network: linkNetwork || null,
      }),
    });
    setLinkRegion("default");
    setLinkUrl("");
    setLinkNetwork("");
    router.refresh();
  };

  const handleDeleteLink = async (linkId: string) => {
    await fetch(`/api/affiliate-links/${linkId}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div>
      <Link
        href="/dashboard/collections"
        className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Collections
      </Link>

      <Card className="mb-6">
        <h2 className="mb-4 text-lg font-semibold">Collection Details</h2>
        <div className="space-y-4">
          <Input
            id="collTitle"
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            id="collDesc"
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </Card>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Products</h2>
        <Button onClick={() => setShowAddProduct(true)} size="sm">
          <Plus className="mr-1 h-4 w-4" />
          Add Product
        </Button>
      </div>

      {initialProducts.length === 0 ? (
        <Card className="py-8 text-center">
          <p className="text-slate-500">
            No products yet. Add your first product recommendation!
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {initialProducts.map((product) => (
            <Card key={product.id} className="p-4">
              <div className="flex items-start gap-3">
                <GripVertical className="mt-1 h-5 w-5 shrink-0 cursor-grab text-slate-300" />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-slate-900">
                        {product.title}
                      </h3>
                      {product.description && (
                        <p className="mt-0.5 text-sm text-slate-500">
                          {product.description}
                        </p>
                      )}
                      {product.priceHint && (
                        <p className="mt-0.5 font-mono text-sm text-violet-600">
                          {product.priceHint}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="rounded p-1 text-red-400 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Affiliate Links
                      </span>
                      <button
                        onClick={() =>
                          setEditingLinks(
                            editingLinks === product.id ? null : product.id
                          )
                        }
                        className="text-xs text-violet-600 hover:underline"
                      >
                        {editingLinks === product.id ? "Done" : "Manage"}
                      </button>
                    </div>

                    {product.affiliateLinks.length > 0 && (
                      <div className="space-y-1">
                        {product.affiliateLinks.map((link) => (
                          <div
                            key={link.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            <span className="w-16 font-mono text-xs text-slate-400">
                              {link.region}
                            </span>
                            <span className="flex-1 truncate text-slate-600">
                              {link.url}
                            </span>
                            {link.network && (
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500">
                                {link.network}
                              </span>
                            )}
                            {editingLinks === product.id && (
                              <button
                                onClick={() => handleDeleteLink(link.id)}
                                className="text-red-400 hover:text-red-600"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {editingLinks === product.id && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <select
                          value={linkRegion}
                          onChange={(e) => setLinkRegion(e.target.value)}
                          className="rounded border border-slate-300 px-2 py-1 text-sm"
                        >
                          {REGIONS.map((r) => (
                            <option key={r.code} value={r.code}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                        <input
                          placeholder="Affiliate URL"
                          value={linkUrl}
                          onChange={(e) => setLinkUrl(e.target.value)}
                          className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm"
                        />
                        <select
                          value={linkNetwork}
                          onChange={(e) => setLinkNetwork(e.target.value)}
                          className="rounded border border-slate-300 px-2 py-1 text-sm"
                        >
                          <option value="">Network</option>
                          {AFFILIATE_NETWORKS.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <Button
                          size="sm"
                          onClick={() => handleAddLink(product.id)}
                          disabled={!linkUrl}
                        >
                          Add
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        title="Add Product"
      >
        <form onSubmit={handleAddProduct} className="space-y-4">
          <Input
            id="pTitle"
            label="Product Title"
            placeholder="e.g. Sony A7IV"
            value={productTitle}
            onChange={(e) => setProductTitle(e.target.value)}
            required
          />
          <Textarea
            id="pDesc"
            label="Description"
            placeholder="Optional description..."
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
          />
          <Input
            id="pPrice"
            label="Price Hint"
            placeholder="e.g. ~£2,100"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
          />
          <Input
            id="pImage"
            label="Image URL"
            placeholder="https://..."
            value={productImageUrl}
            onChange={(e) => setProductImageUrl(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setShowAddProduct(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={addingProduct}>
              {addingProduct ? "Adding..." : "Add Product"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
