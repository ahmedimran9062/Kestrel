import { useState } from "react";
import Button from "../../ui/button/Button";
export default function CopyLinkButton({ id }) {
  const [label, setLabel] = useState("Copy tracking link");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/track/${id}`,
      );
      setLabel("Link copied");
    } catch {
      setLabel("Could not copy");
    }

    setTimeout(() => setLabel("Copy tracking link"), 2000);
  }

  return (
    <Button variant="outline" size="small" onClick={handleCopy}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1" />
      </svg>
      {label}
    </Button>
  );
}
