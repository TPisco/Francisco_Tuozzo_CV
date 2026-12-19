"use client";

import Link from "next/link";
import { Icon } from "@/components/icon";
import { WindowFrame } from "@/components/window-frame";
import { useI18n } from "@/i18n/provider";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

/**
 * The 404 page: the 3D me picking up a lost puppy in a box marked 404, and a
 * button back to the home page. Laid out like the home page's hero card; on
 * phones the photo comes first.
 */
export function NotFoundContent() {
  const { t } = useI18n();
  const copy = t.notFound;

  return (
    <section className="wrap pt-24 sm:pt-28">
      <WindowFrame className="rounded-surface bg-shell shadow-soft" barClassName="h-10 px-5">
        <div className="grid items-center gap-10 px-6 pb-10 pt-8 sm:px-12 sm:pb-14 sm:pt-12 lg:grid-cols-2 lg:gap-12 lg:px-16 lg:py-16">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="mt-5 pb-1 text-[clamp(2.5rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-ink [text-wrap:balance]">
              {copy.headingLead} <span className="accent-serif">{copy.headingAccent}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-snug sm:text-xl">
              <span className="block text-ink">{copy.lead}</span>
              <span className="block text-ink-soft">{copy.leadMuted}</span>
            </p>
            <div className="mt-9 flex flex-col gap-5 sm:items-start">
              <Link
                href="/"
                className="group inline-flex h-12 shrink-0 items-center whitespace-nowrap justify-center gap-3 rounded-full bg-ink pl-2 pr-6 text-[15px] font-medium text-cream no-underline shadow-lift transition-[background-color,transform] duration-200 ease-out hover:bg-clay-deep active:scale-[0.97]"
              >
                <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/15">
                  <Icon
                    icon={faArrowLeft}
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
                  />
                </span>
                {copy.home}
              </Link>
              <Link href="/play" className="link-underline self-center text-center text-[15px] sm:self-start sm:text-left">
                {copy.play}
              </Link>
            </div>
          </div>

          <figure className="order-first lg:order-last">
            <div className="overflow-hidden rounded-frame border border-ink/10 shadow-lift lg:rotate-[1.2deg]">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized webp, no optimizer needed */}
              <img
                src="/not-found/lost-puppy-720.webp"
                srcSet="/not-found/lost-puppy-720.webp 720w, /not-found/lost-puppy-1440.webp 1440w"
                sizes="(min-width: 1024px) 480px, 100vw"
                width={1440}
                height={960}
                alt={copy.imageAlt}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-center font-mono text-xs text-ink-faint">{copy.caption}</figcaption>
          </figure>
        </div>
      </WindowFrame>
    </section>
  );
}
