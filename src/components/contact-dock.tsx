"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { profile } from "@/data/portfolio";
import { useI18n } from "@/i18n/provider";
import { useDismiss } from "@/lib/use-dismiss";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faCheck, faCopy, faEnvelope, faXmark } from "@fortawesome/free-solid-svg-icons";

/**
 * A small envelope button in the bottom-right corner of every page, named
 * "Contact me" for screen readers. It opens a card with my email address to copy or
 * write to, LinkedIn, and the full form on Info. It steps aside while the
 * footer or the contact section is on screen, since they hold the same links.
 */
export function ContactDock() {
  const { t } = useI18n();
  const copy = t.contactDock;
  const pathname = usePathname();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  // Hidden until the first check says the footer isn't already on screen.
  const [aside, setAside] = useState(true);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close, buttonRef);

  // A new page starts with the card closed, and has its own contact section or not.
  useEffect(() => {
    setOpen(false);
    const targets = [document.querySelector("footer"), document.getElementById("contact")].filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) {
      setAside(false);
      return;
    }
    const onScreen = new Set<Element>();
    // The bottom margin hides the button just before the footer reaches it.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setAside(onScreen.size > 0);
      },
      { rootMargin: "0px 0px -96px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (aside) setOpen(false);
  }, [aside]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      /* clipboard blocked: the address is on screen, ready to select */
    }
  };

  return (
    // The box around the card and the button lets clicks through its empty corner,
    // so a click beside the button reaches the page and closes the card.
    <div
      ref={ref}
      className={`contact-dock pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end transition-[opacity,transform,translate,visibility] duration-200 ease-out sm:right-6 ${
        aside ? "invisible translate-y-2 opacity-0" : "visible"
      }`}
    >
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={copy.title}
          className="pointer-events-auto mb-3 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right animate-pop rounded-frame border border-ink/10 bg-shell p-5 shadow-lift"
        >
          <p className="text-lg font-medium tracking-tight text-ink">{copy.title}</p>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{copy.lead}</p>

          <div className="mt-4 flex items-center gap-2 rounded-full border border-ink/10 bg-cream/60 py-1 pl-4 pr-1">
            <span className="min-w-0 flex-1 select-all truncate text-sm font-medium text-ink">{profile.email}</span>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copy.copy}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.94] ${
                copied ? "border-clay/40 text-clay-deep" : "border-ink/10 bg-shell text-ink-soft hover:border-ink/30 hover:text-ink"
              }`}
            >
              <Icon icon={copied ? faCheck : faCopy} className="h-3.5 w-3.5" />
            </button>
          </div>
          <p aria-live="polite" className="mt-1.5 h-4 pl-4 text-xs font-medium text-clay-deep">
            {copied ? copy.copied : ""}
          </p>

          <a href={`mailto:${profile.email}`} className="btn-primary mt-2 w-full no-underline">
            <Icon icon={faEnvelope} className="h-3.5 w-3.5" />
            {copy.write}
          </a>

          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <Link href="/info#contact" onClick={close} className="link-underline">
              {copy.form}
            </Link>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ink-soft no-underline transition-colors hover:text-ink"
            >
              <Icon icon={faLinkedin} className="h-4 w-4" />
              LinkedIn
              <span className="sr-only"> ({t.nav.newTab})</span>
            </a>
          </div>
        </div>
      ) : null}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-shell/90 text-ink shadow-lift backdrop-blur-md transition-[transform,border-color,color] duration-150 ease-out hover:border-ink/30 hover:text-clay-deep active:scale-[0.96]"
      >
        <Icon icon={open ? faXmark : faEnvelope} className="h-[18px] w-[18px]" />
        {/* The envelope alone, so the button covers as little as it can; its name is still read out. */}
        <span className="sr-only">{copy.button}</span>
      </button>
    </div>
  );
}
