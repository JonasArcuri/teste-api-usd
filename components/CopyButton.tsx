"use client";

export function CopyButton({ text }: { text: string }) {
  return (
    <button
      onClick={() => navigator.clipboard.writeText(text)}
      style={{
        padding:"10px",
        borderRadius:"50%",
        background:"rgba(255,255,255,0.1)",
        border:"1px solid var(--border)",
        cursor:"pointer"
      }}
    >
      📋
    </button>
  );
}

