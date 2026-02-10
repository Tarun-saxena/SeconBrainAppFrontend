import React, { useState, useEffect, useCallback } from "react";
import { Input } from "./input";
import { Button } from "./button";
import { XIcon } from "../icons/x";
import { DocumentIcon } from "../icons/document";
import { LinkIcon } from "../icons/link";
import { YoutubeIcon } from "../icons/youtube";

// UI types – these will be mapped to backend enums
export type ContentType = "note" | "tweet" | "video" | "article" | "link";

interface CreateContentModalProps {
  open: boolean;
  onClose: () => void;
  onContentAdded?: (content: unknown) => void;
}

const VITE_API_URL = import.meta.env.VITE_API_URL;

const CONTENT_TYPES: { value: ContentType; label: string; icon: React.ReactNode }[] = [
  { value: "note", label: "Note", icon: <DocumentIcon size="sm" /> },
  { value: "tweet", label: "Tweet", icon: <XIcon size="sm" /> },
  { value: "video", label: "Video", icon: <YoutubeIcon size="sm" /> },
  { value: "article", label: "Article", icon: <DocumentIcon size="sm" /> },
  { value: "link", label: "Link", icon: <LinkIcon size="sm" /> },
];

function detectTypeFromUrl(description: string): ContentType | null {
  if (!description.trim()) return null;
  if (/(?:youtube\.com|youtu\.be)/.test(description)) return "video";
  if (/(?:twitter\.com|x\.com)\/[\w]+\/status\/\d+/.test(description)) return "tweet";
  if (/^https?:\/\//.test(description.trim())) return "link";
  return null;
}

export function CreateContentModal({
  open,
  onClose,
  onContentAdded,
}: CreateContentModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [contentType, setContentType] = useState<ContentType>("note");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = useCallback(() => {
    setTitle("");
    setDescription("");
    setContentType("note");
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!open) resetForm();
  }, [open, resetForm]);

  useEffect(() => {
    const suggested = detectTypeFromUrl(description);
    if (suggested && contentType === "note") setContentType(suggested);
  }, [description, contentType]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const raw = description.trim();
      const isUrl = /^https?:\/\/\S+$/i.test(raw);
      if (!isUrl) {
        setError("Please enter a valid URL starting with http:// or https://");
        return;
      }

      // Normalise X links to twitter.com for backend compatibility.
      const normalisedLink =
        contentType === "tweet" ? raw.replace("x.com", "twitter.com") : raw;

      // Map UI types to backend enum: image | video | article | audio | tweet
      let apiType: "image" | "video" | "article" | "audio" | "tweet";
      switch (contentType) {
        case "video":
          apiType = "video";
          break;
        case "tweet":
          apiType = "tweet";
          break;
        case "article":
          apiType = "article";
          break;
        case "link":
        case "note":
        default:
          // Treat generic links/notes as article on the backend
          apiType = "article";
          break;
      }

      setLoading(true);
      const res = await fetch(`${VITE_API_URL}/api/v1/content`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          title: title.trim() || "Untitled",
          description: normalisedLink,
          type: apiType,
          link: normalisedLink,
        }),
      });

      let data: { content?: unknown; data?: unknown; message?: string; error?: string; msg?: string };
      try {
        data = await res.json();
      } catch {
        setError("Invalid response from server. Please try again.");
        return;
      }

      if (!res.ok) {
        const message =
          data?.message ?? data?.error ?? data?.msg ?? "Failed to create content. Please try again.";
        setError(message);
        return;
      }

      const created = data?.content ?? data?.data ?? data;
      if (created != null) {
        onContentAdded?.(created);
      }
      onClose();
    } catch (err) {
      setError("Something went wrong. Please check your connection and try again.");
      console.error("Failed to create content:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-content-title"
      >
        <div
          className="w-full max-w-lg bg-white border border-neutral-200 rounded-2xl shadow-md"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b border-neutral-200">
            <h2 id="create-content-title" className="text-lg font-semibold">
              Add content
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition"
              aria-label="Close"
            >
              <XIcon size="md" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 space-y-4">
            <Input
              label="Title"
              type="text"
              placeholder="Quick name for this item"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-neutral-700">
                Description or URL
              </label>
              <textarea
                placeholder="Paste a link or write a short note"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={3}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/10 hover:border-neutral-300 resize-none"
              />
            </div>

            <div className="space-y-1">
              <span className="block text-sm font-medium text-neutral-700">
                Type
              </span>
              <div className="flex flex-wrap gap-2">
                {CONTENT_TYPES.map(({ value, label, icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setContentType(value)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border ${
                      contentType === value
                        ? "bg-neutral-900 text-white border-neutral-900"
                        : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300"
                    }`}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div className="flex items-center gap-2 pt-1">
              <Button
                text="Cancel"
                type="button"
                variant="ghost"
                onClick={onClose}
                className="flex-1"
              />
              <Button
                text={loading ? "Saving..." : "Save"}
                type="submit"
                className="flex-1"
                disabled={loading}
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
