"use client";

import { useEffect } from "react";

export function SidebarHover() {
  useEffect(() => {
    const menu = document.querySelector<HTMLElement>(
      '#nd-sidebar [data-id$="-viewport"] > div.flex.flex-col[class~="gap-0.5"]',
    );

    if (!menu) return;

    menu.classList.add("sidebar-hover-menu");

    const indicator = document.createElement("div");
    indicator.className = "sidebar-hover-indicator";

    menu.prepend(indicator);

    const handleHover = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;

      const item = event.target.closest<HTMLElement>(
        'a[data-active], button[class~="hover:transition-none"]',
      );

      if (!item || !menu.contains(item)) return;

      const rect = item.getBoundingClientRect();
      const parent = menu.getBoundingClientRect();

      indicator.style.transform = `translateY(${rect.top - parent.top}px)`;

      indicator.style.height = `${rect.height}px`;
      indicator.style.opacity = "1";
    };

    const handleLeave = () => {
      indicator.style.opacity = "0";
    };

    menu.addEventListener("pointerover", handleHover);
    menu.addEventListener("pointerleave", handleLeave);

    return () => {
      menu.removeEventListener("pointerover", handleHover);
      menu.removeEventListener("pointerleave", handleLeave);
      menu.classList.remove("sidebar-hover-menu");
      indicator.remove();
    };
  }, []);

  return null;
}
