/**
 * Orra-Street-inspired masked word-by-word vertical slide reveal engine.
 *
 * - Headings (`h1`, `h2`, `h3`, `.type-hero`, `.type-display-xl`, `.type-section-h2`,
 *   `.type-statement`) slide DOWN from `translateY(-110%)` → `0%` inside tight
 *   `overflow: hidden` word masks.
 * - Body copy (`p`, `blockquote`) slides UP from `translateY(110%)` → `0%`.
 * - 100% React 19 safe: only animates pure text-node leaf elements, preserves the exact
 *   original `Node[]` references, and restores them on animation finish or immediately
 *   before any route/locale update via `restoreAllTextAnimations()`.
 * - Works cleanly in both LTR and Arabic RTL (splits by word, never breaks Arabic ligatures).
 */

type RevealDirection = "down" | "up";

interface ActiveEntry {
  originalNodes: Node[];
  originalAriaLabel: string | null;
  animations: Animation[];
  done: boolean;
}

const activeEntries = new Map<HTMLElement, ActiveEntry>();

const HEADING_SELECTOR =
  "h1, h2, h3, .type-hero, .type-display-xl, .type-section-h2, .type-statement";
const BODY_SELECTOR = "p, blockquote";
const CANDIDATE_SELECTOR = `${HEADING_SELECTOR}, ${BODY_SELECTOR}`;

const SKIP_ANCESTOR_SELECTOR = [
  "[data-no-text-anim]",
  "[aria-live]",
  "[role='alert']",
  "[role='status']",
  "[role='dialog']",
  "[role='listbox']",
  "button",
  "select",
  "label",
  "form",
  "table",
  "nav",
].join(", ");

const NUMERIC_ONLY_RE = /^[\d\s/.,$€£¥%+\-–—:#·•✓×()]+$/;

const EASE_OUT_EXPO = "cubic-bezier(0.22, 1, 0.36, 1)";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isHeadingTarget(el: HTMLElement): boolean {
  const tag = el.tagName;
  if (tag === "H1" || tag === "H2" || tag === "H3") return true;
  return (
    el.classList.contains("type-hero") ||
    el.classList.contains("type-display-xl") ||
    el.classList.contains("type-section-h2") ||
    el.classList.contains("type-statement")
  );
}

function isPlainTextSpan(node: Node): node is HTMLSpanElement {
  if (node.nodeType !== Node.ELEMENT_NODE || node.nodeName !== "SPAN") {
    return false;
  }
  const el = node as HTMLSpanElement;
  if (el.hasAttribute("data-no-text-anim") || el.hasAttribute("aria-hidden")) {
    return false;
  }
  if (el.childNodes.length === 0) return false;
  for (let i = 0; i < el.childNodes.length; i += 1) {
    if (el.childNodes[i].nodeType !== Node.TEXT_NODE) return false;
  }
  return true;
}

function isEligibleTextElement(el: HTMLElement): boolean {
  if (activeEntries.has(el)) return false;
  if (el.closest(SKIP_ANCESTOR_SELECTOR)) return false;
  if (el.childNodes.length === 0) return false;

  // Strictly pure text leaves, <br> line breaks, or plain text-only styling <span>s
  let hasTextNode = false;
  for (let i = 0; i < el.childNodes.length; i += 1) {
    const node = el.childNodes[i];
    if (node.nodeType === Node.TEXT_NODE) {
      if ((node.textContent ?? "").trim().length > 0) hasTextNode = true;
    } else if (node.nodeType === Node.ELEMENT_NODE && node.nodeName === "BR") {
      continue;
    } else if (isPlainTextSpan(node)) {
      if ((node.textContent ?? "").trim().length > 0) hasTextNode = true;
    } else {
      return false;
    }
  }
  if (!hasTextNode) return false;

  const raw = el.textContent ?? "";
  const trimmed = raw.trim();
  if (trimmed.length < 2) return false;
  if (NUMERIC_ONLY_RE.test(trimmed)) return false;

  // Skip visually hidden or zero-size elements
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  // Skip ultra-tiny micro-labels (<= 11px) unless heading
  if (!isHeadingTarget(el)) {
    const fontSize = parseFloat(window.getComputedStyle(el).fontSize || "14");
    if (fontSize < 12) return false;
  }

  return true;
}

function restoreElement(el: HTMLElement) {
  const entry = activeEntries.get(el);
  if (!entry) return;
  activeEntries.delete(el);
  entry.done = true;

  for (const anim of entry.animations) {
    try {
      anim.cancel();
    } catch {
      // ignore already-finished animations
    }
  }

  el.classList.remove("orra-scroll-pending");

  if (el.isConnected) {
    if (entry.originalAriaLabel === null) {
      el.removeAttribute("aria-label");
    } else {
      el.setAttribute("aria-label", entry.originalAriaLabel);
    }
    el.replaceChildren(...entry.originalNodes);
  }
}

/**
 * Immediately cancels all running word animations and restores the exact original
 * DOM Text nodes so React reconciliation during route/locale transitions is 100% safe.
 */
export function restoreAllTextAnimations() {
  const elements = Array.from(activeEntries.keys());
  for (const el of elements) {
    restoreElement(el);
  }
  if (typeof document !== "undefined") {
    document.querySelectorAll(".orra-scroll-pending").forEach((node) => {
      node.classList.remove("orra-scroll-pending");
    });
  }
}

function appendMaskedWords(
  chunk: string,
  container: Node,
  innerSpans: HTMLSpanElement[]
) {
  const tokens = chunk.split(/(\s+)/);
  for (const token of tokens) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      container.appendChild(document.createTextNode(token));
      continue;
    }

    const mask = document.createElement("span");
    mask.setAttribute("aria-hidden", "true");
    mask.style.display = "inline-block";
    mask.style.overflow = "hidden";
    mask.style.verticalAlign = "top";
    mask.style.paddingBottom = "0.16em";
    mask.style.marginBottom = "-0.16em";
    mask.style.paddingTop = "0.04em";
    mask.style.marginTop = "-0.04em";
    mask.style.paddingInlineEnd = "0.04em";
    mask.style.marginInlineEnd = "-0.04em";

    const inner = document.createElement("span");
    inner.textContent = token;
    inner.style.display = "inline-block";
    inner.style.willChange = "transform";
    inner.style.transformOrigin = "0% 100%";

    mask.appendChild(inner);
    container.appendChild(mask);
    innerSpans.push(inner);
  }
}

function animateElementWords(
  el: HTMLElement,
  direction: RevealDirection,
  baseDelayMs = 0
) {
  if (!el.isConnected || activeEntries.has(el)) return;

  const originalNodes = Array.from(el.childNodes);
  const accessibleText = originalNodes
    .map((n) => (n.nodeName === "BR" ? " " : (n.textContent ?? "")))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  if (!accessibleText) return;

  const originalAriaLabel = el.getAttribute("aria-label");

  // Tokenize text nodes & plain styling <span>s into word masks while preserving <br> line breaks
  const frag = document.createDocumentFragment();
  const innerSpans: HTMLSpanElement[] = [];

  for (const node of originalNodes) {
    if (node.nodeType === Node.ELEMENT_NODE && node.nodeName === "BR") {
      frag.appendChild(document.createElement("br"));
      continue;
    }

    if (isPlainTextSpan(node)) {
      const spanClone = document.createElement("span");
      if (node.className) spanClone.className = node.className;
      appendMaskedWords(node.textContent ?? "", spanClone, innerSpans);
      frag.appendChild(spanClone);
      continue;
    }

    appendMaskedWords(node.textContent ?? "", frag, innerSpans);
  }

  if (innerSpans.length === 0) return;

  if (!originalAriaLabel) {
    el.setAttribute("aria-label", accessibleText);
  }

  el.classList.remove("orra-scroll-pending");
  el.replaceChildren(frag);

  const isDown = direction === "down";
  const fromY = isDown ? "-112%" : "112%";
  const duration = isDown ? 640 : 560;
  const maxStaggerSpan = isDown ? 340 : 280;
  const stepMs =
    innerSpans.length > 1
      ? Math.min(isDown ? 38 : 18, maxStaggerSpan / (innerSpans.length - 1))
      : 0;

  const animations: Animation[] = innerSpans.map((span, idx) =>
    span.animate(
      [
        { transform: `translateY(${fromY})` },
        { transform: "translateY(0%)" },
      ],
      {
        duration,
        delay: baseDelayMs + Math.round(idx * stepMs),
        easing: EASE_OUT_EXPO,
        fill: "both",
      }
    )
  );

  const entry: ActiveEntry = {
    originalNodes,
    originalAriaLabel,
    animations,
    done: false,
  };
  activeEntries.set(el, entry);

  Promise.allSettled(animations.map((a) => a.finished)).then(() => {
    if (!entry.done) {
      restoreElement(el);
    }
  });
}

export interface TextRevealOptions {
  /**
   * When true (after route change or language switch), animate currently visible
   * above-the-fold text immediately. When false (initial cold page load), keep
   * above-the-fold text instantly painted for 100/100 LCP and only animate
   * below-the-fold text as the user scrolls.
   */
  animateVisibleNow: boolean;
}

function animateImageReveal(img: HTMLImageElement, delayMs = 0) {
  if (!img.isConnected) return;
  const clipAnim = img.animate(
    [
      { clipPath: "inset(100% 0% 0% 0%)", transform: "scale(1.08)" },
      { clipPath: "inset(0% 0% 0% 0%)", transform: "scale(1)" },
    ],
    {
      duration: 680,
      delay: delayMs,
      easing: EASE_OUT_EXPO,
      fill: "both",
    }
  );
  clipAnim.onfinish = () => {
    try {
      clipAnim.cancel();
    } catch {
      // ignore
    }
  };
}

export function setupOrraTextReveal(
  root: HTMLElement,
  { animateVisibleNow }: TextRevealOptions
): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const candidates = Array.from(
    root.querySelectorAll<HTMLElement>(CANDIDATE_SELECTOR)
  ).filter(isEligibleTextElement);

  const viewportHeight = window.innerHeight || 900;
  const immediateTargets: HTMLElement[] = [];
  const scrollTargets: HTMLElement[] = [];

  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    const isInInitialView = rect.top < viewportHeight * 0.94 && rect.bottom > 0;
    if (isInInitialView) {
      if (animateVisibleNow) {
        immediateTargets.push(el);
      }
    } else if (rect.top >= viewportHeight * 0.94) {
      scrollTargets.push(el);
    }
  }

  // Trigger above-the-fold reveals immediately after route/locale transitions
  immediateTargets.forEach((el, idx) => {
    const direction: RevealDirection = isHeadingTarget(el) ? "down" : "up";
    animateElementWords(el, direction, Math.min(idx * 45, 220));
  });

  // Orra-Street HaiderMotions solid-grey-to-photo bottom-to-top clip-path card reveal
  const cardImages = Array.from(
    root.querySelectorAll<HTMLImageElement>(
      ".rounded-card img, .rounded-panel img"
    )
  ).filter((img) => {
    if (img.closest("[data-no-text-anim]")) return false;
    if (parseFloat(window.getComputedStyle(img).opacity || "1") < 0.05) {
      return false;
    }
    const rect = img.getBoundingClientRect();
    return rect.width >= 140 && rect.height >= 140;
  });

  const immediateImages: HTMLImageElement[] = [];
  const scrollImages: HTMLImageElement[] = [];

  for (const img of cardImages) {
    const rect = img.getBoundingClientRect();
    const isInInitialView = rect.top < viewportHeight * 0.94 && rect.bottom > 0;
    if (isInInitialView) {
      if (animateVisibleNow) immediateImages.push(img);
    } else if (rect.top >= viewportHeight * 0.94) {
      scrollImages.push(img);
    }
  }

  immediateImages.forEach((img, idx) => {
    animateImageReveal(img, Math.min(idx * 70, 280));
  });

  // Prepare below-the-fold targets for crisp scroll-triggered reveals
  const observer = new IntersectionObserver(
    (entries) => {
      let textBatch = 0;
      let imgBatch = 0;
      for (const ioEntry of entries) {
        if (!ioEntry.isIntersecting) continue;
        const target = ioEntry.target as HTMLElement;
        observer.unobserve(target);
        if (target.tagName === "IMG") {
          target.style.clipPath = "";
          animateImageReveal(
            target as HTMLImageElement,
            Math.min(imgBatch * 75, 240)
          );
          imgBatch += 1;
        } else {
          const direction: RevealDirection = isHeadingTarget(target)
            ? "down"
            : "up";
          animateElementWords(target, direction, Math.min(textBatch * 55, 180));
          textBatch += 1;
        }
      }
    },
    {
      rootMargin: "0px 0px -6% 0px",
      threshold: 0.12,
    }
  );

  for (const el of scrollTargets) {
    el.classList.add("orra-scroll-pending");
    observer.observe(el);
  }

  for (const img of scrollImages) {
    const card = img.closest(".rounded-card, .rounded-panel");
    const hasWhiteOverlayText = Boolean(card?.querySelector(".text-white"));
    if (!hasWhiteOverlayText) {
      img.style.clipPath = "inset(100% 0% 0% 0%)";
    }
    observer.observe(img);
  }

  return () => {
    observer.disconnect();
    for (const el of scrollTargets) {
      el.classList.remove("orra-scroll-pending");
    }
    for (const img of scrollImages) {
      img.style.clipPath = "";
    }
    restoreAllTextAnimations();
  };
}
