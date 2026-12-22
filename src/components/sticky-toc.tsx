'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from 'lucide-react';
import { TOCScrollArea, useItems, useTOCItems } from 'fumadocs-ui/components/toc';
import { TOCItem, TOCItems } from 'fumadocs-ui/components/toc/default';
import type { TOCItemType } from 'fumadocs-core/toc';

function getHeadingPath(items: TOCItemType[], activeIndex: number) {
  const path: number[] = [];
  let depth = Number.POSITIVE_INFINITY;

  for (let index = activeIndex; index >= 0; index--) {
    const item = items[index];

    if (item.depth >= depth) continue;
    depth = item.depth;

    if (depth >= 2 && depth <= 4) path.unshift(index);
    if (depth <= 2) break;
  }

  return path;
}

export function StickyTOC() {
  const items = useTOCItems();
  const activeUrl = useItems().find((item) => item.active)?.original.url;
  const activeIndex = items.findIndex((item) => item.url === activeUrl);
  const activePath = useMemo(
    () => getHeadingPath(items, activeIndex),
    [items, activeIndex],
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [pinnedUrls, setPinnedUrls] = useState<string[]>([]);

  useEffect(() => {
    const scroll = scrollRef.current;
    const list = listRef.current;
    if (!scroll || !list) return;

    let frame = 0;

    const update = () => {
      const links = Array.from(
        list.querySelectorAll<HTMLAnchorElement>(':scope > a[data-active]'),
      );
      let visibleTop = scroll.getBoundingClientRect().top + scroll.clientTop;
      const next: string[] = [];

      for (const index of activePath) {
        const link = links[index];
        if (!link) continue;

        const bounds = link.getBoundingClientRect();
        if (bounds.top < visibleTop - 1) {
          next.push(items[index].url);
          visibleTop += bounds.height;
        }
      }

      setPinnedUrls((previous) =>
        previous.length === next.length &&
        previous.every((url, index) => url === next[index])
          ? previous
          : next,
      );
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(scroll);
    observer.observe(list);
    scroll.addEventListener('scroll', schedule, { passive: true });
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scroll.removeEventListener('scroll', schedule);
    };
  }, [items, activePath]);

  const pinnedItems = activePath
    .map((index) => items[index])
    .filter((item) => pinnedUrls.includes(item.url));

  if (items.length === 0) {
    return (
      <div
        id="nd-toc-placeholder"
        className="hidden xl:layout:[--fd-toc-width:268px]"
      />
    );
  }

  return (
    <div
      id="nd-toc"
      className="sticky top-(--fd-docs-row-1) h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] flex flex-col [grid-area:toc] w-(--fd-toc-width) pt-12 pe-4 pb-2 xl:layout:[--fd-toc-width:268px] max-xl:hidden"
    >
      <h3 id="toc-title" className="inline-flex items-center gap-1.5 text-sm text-fd-muted-foreground">
        <Text className="size-4" />
        On this page
      </h3>
      <TOCScrollArea ref={scrollRef} className="ms-px mt-3 mask-none pt-0">
        <div className="pointer-events-none sticky top-0 z-10 h-0">
          {pinnedItems.length > 0 && (
            <div className="pointer-events-auto absolute inset-x-0 top-0 isolate bg-fd-background">
              <div className="flex flex-col overflow-hidden rounded-lg bg-fd-primary/5 shadow-[0_10px_18px_-8px_rgba(0,0,0,0.30)] dark:shadow-[0_10px_18px_-8px_rgba(0,0,0,0.55)]">
                {pinnedItems.map((item) => (
                  <TOCItem
                    key={item.url}
                    item={item}
                    autoScroll={false}
                    className="py-1.5! font-medium text-fd-primary hover:text-fd-primary [&>svg]:hidden"
                    style={{ paddingInlineStart: 10 + Math.max(0, item.depth - 2) * 12 }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        <TOCItems ref={listRef}>
          {items.map((item) => (
            <TOCItem key={item.url} item={item} />
          ))}
        </TOCItems>
      </TOCScrollArea>
    </div>
  );
}
