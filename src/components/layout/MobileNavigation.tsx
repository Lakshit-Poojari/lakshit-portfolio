"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import NavigationLinks from "./NavigationLinks";

export default function MobileNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [previousPath, setPreviousPath] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== previousPath) {
    setPreviousPath(pathname);
    setIsOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div className="lg:hidden" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="min-h-11 rounded-sm border border-border-strong px-4 font-mono text-meta"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-20 border-b border-border bg-background"
      >
        <nav aria-label="Main" className="px-gutter py-4">
          <NavigationLinks className="flex flex-col" onNavigate={() => setIsOpen(false)} />
        </nav>
      </div>
    </div>
  );
}