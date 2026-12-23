"use client";

import { useState } from "react";
import ContactModal from "./ContactModal";

export default function ContactControl({ className }: { className: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        aria-label="Open contact modal"
        onClick={(event) => {
          event.currentTarget.focus();
          setIsOpen(true);
        }}
      >
        Contact
      </button>
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
