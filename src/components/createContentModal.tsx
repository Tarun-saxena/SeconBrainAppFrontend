import { useState } from "react";
import { Input } from "./input";
import { Button } from "./button";
import { XIcon } from "../icons/x";

interface CreateContentModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateContentModal({
  open,
  onClose,
}: CreateContentModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-800">
            <h2 className="text-xl font-semibold text-white">
              Create New Content
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
              aria-label="Close"
            >
              <XIcon size="md" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <Input
              label="Title"
              type="text"
              placeholder="Enter a title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="bg-neutral-950 border-neutral-800 text-white placeholder:text-neutral-500 focus:border-neutral-700"
            />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-neutral-300">
                Description / URL
              </label>
              <textarea
                placeholder="Enter description or paste a URL"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder:text-neutral-500 shadow-sm outline-none transition focus:border-neutral-700 focus:ring-2 focus:ring-neutral-700/20 hover:border-neutral-700 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <Button
                text="Cancel"
                type="button"
                variant="ghost"
                onClick={onClose}
                className="flex-1"
              />
              <Button
                text="Create"
                type="submit"
                className="flex-1"
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
