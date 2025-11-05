import React from "react";

export default function DocModal({
  open,
  doc,
  onClose,
  onRequestAccess,
}: {
  open: boolean;
  doc: any | null;
  onClose: () => void;
  onRequestAccess?: (docTitle: string) => void;
}) {
  if (!open || !doc) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl rounded-xl bg-card/60 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">{doc.title}</div>
            <div className="text-sm text-white/70 mt-1">
              {doc.type} • {doc.status ?? "Public"}
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white">
            Close
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <div className="h-64 w-full rounded-md bg-black/30 border border-border/40 flex items-center justify-center text-white/60">
              Mock document preview (PDF)
            </div>
            <p className="mt-3 text-sm text-white/70">{doc.description}</p>
          </div>
          <div>
            <div className="rounded-md border border-border/40 bg-card/40 p-4">
              <div className="text-sm text-white/70">Filename</div>
              <div className="mt-2 font-medium">
                {doc.filename ?? "document.pdf"}
              </div>
              <div className="mt-4 flex gap-2">
                {doc.filename ? (
                  <a
                    href={`/documents/${doc.filename}`}
                    download
                    className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    Download
                  </a>
                ) : (
                  <button
                    onClick={() => onRequestAccess?.(doc.title)}
                    className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    Request Document
                  </button>
                )}
                <button
                  onClick={() => {
                    onRequestAccess?.(doc.title);
                    onClose();
                  }}
                  className="rounded-md border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                >
                  Request Access
                </button>
              </div>
            </div>

            <div className="mt-4 text-sm text-white/70">
              <div className="font-semibold">Details</div>
              <div className="mt-2">Type: {doc.type}</div>
              <div>Category: {doc.category ?? "General"}</div>
              <div className="mt-2">Published: {doc.published ?? "TBD"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
