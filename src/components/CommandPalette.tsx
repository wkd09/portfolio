"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { CopyEmailButton } from "./CopyEmailButton";

export type Command = { label: string; href: string; detail?: string };

export function CommandPalette({ locale, commands, languageLink }: {
  locale: Locale;
  commands: Command[];
  languageLink: Command;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const labels = ui[locale];
  const searchText = query.trim().toLocaleLowerCase();
  const visible = [...commands, languageLink].filter(({ label, detail }) =>
    (label + " " + (detail ?? "")).toLocaleLowerCase().includes(searchText)
  );
  const showCopy = [labels.copy, "copy email", "junminn.j@gmail.com"].some((text) =>
    text.toLocaleLowerCase().includes(searchText)
  );

  const open = useCallback((trigger: Element | null) => {
    const element = dialog.current;
    if (!element) return;
    if (!element.open) {
      previousFocus.current = trigger instanceof HTMLElement ? trigger : null;
      element.showModal();
    }
    search.current?.focus();
  }, []);

  useEffect(() => {
    function openOnShortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open(document.activeElement);
      }
    }

    window.addEventListener("keydown", openOnShortcut);
    return () => window.removeEventListener("keydown", openOnShortcut);
  }, [open]);

  function focusResult(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    const items = Array.from(results.current?.querySelectorAll<HTMLElement>("a, button") ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "Enter" && event.target === search.current && items[0]) {
      event.preventDefault();
      items[0].click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (event.target !== search.current && index === -1) return;
      event.preventDefault();
      const next = index + (event.key === "ArrowDown" ? 1 : -1);
      if (event.key === "ArrowUp" && index < 0) items.at(-1)?.focus();
      else if (next < 0 || next >= items.length) search.current?.focus();
      else items[next]?.focus();
    }
  }

  function close(restoreFocus = true) {
    dialog.current?.close();
    if (restoreFocus) previousFocus.current?.focus();
    previousFocus.current = null;
    setQuery("");
  }

  return (
    <>
      <button type="button" className="command-trigger" aria-label={labels.search}
        aria-keyshortcuts="Meta+K Control+K" aria-haspopup="dialog" onClick={(event) => open(event.currentTarget)}>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <dialog ref={dialog} className="command-dialog" aria-labelledby="command-title"
        onKeyDown={focusResult}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
        <div className="command-surface">
          <div className="command-heading">
            <h2 id="command-title">{labels.search}</h2>
            <button type="button" className="text-button" onClick={() => close()}>{labels.close}</button>
          </div>
          <input ref={search} type="search" aria-label={labels.searchPlaceholder} placeholder={labels.searchPlaceholder}
            value={query} onChange={(event) => setQuery(event.target.value)} />
          {!visible.length && !showCopy && <p className="command-empty" role="status">{labels.noResults}</p>}
          <ul ref={results} className="command-results">
            {visible.map(({ label, href, detail }) => (
              <li key={href}>
                {href.startsWith("/") ? (
                  <Link href={href} onClick={() => close(false)}>{label}{detail && <small>{detail}</small>}</Link>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => close()}>
                    {label}{detail && <small>{detail}</small>}
                  </a>
                )}
              </li>
            ))}
            {showCopy && <li><CopyEmailButton className="command-copy" label={labels.copy} copied={labels.copied} failed={labels.copyFailed} /></li>}
          </ul>
        </div>
      </dialog>
    </>
  );
}
