import { ArrowDown, Box, Folder, ShipWheel } from "lucide-react";

const containerCard =
  "flex min-w-0 items-center gap-3 rounded-xl border border-fd-border bg-fd-card px-4 py-3 shadow-sm";
const flowLabel =
  "relative z-10 rounded-full border border-fd-border bg-fd-card px-2.5 py-0.5 text-xs font-medium shadow-sm";

export function PodLogsDiagram() {
  return (
    <figure
      aria-label="Передача логов между контейнерами внутри Pod"
      className="not-prose @container relative my-5 rounded-2xl border-2 border-dashed border-emerald-700 bg-emerald-950/[0.04] p-4 pt-5 text-fd-foreground dark:border-emerald-600 dark:bg-emerald-400/[0.06]"
    >
      <div className="absolute -top-3 left-3 flex items-center gap-1 rounded-full border border-fd-border bg-fd-card px-2 py-0.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
        <ShipWheel aria-hidden="true" size={14} />
        Pod
      </div>

      <p className="font-mono text-sm font-semibold">
        user-service-7c9d4-8xk2p{" "}
        <span className="text-gray-600">- уникальное имя pod</span>
      </p>
      <p className="mt-1 font-mono text-xs font-medium text-orange-800 dark:text-orange-300">
        user-service:1.0{" "}
        <span className="text-gray-600">
          - Docker контейнер с тэгом (версией)
        </span>
      </p>

      <div className="relative mt-5 grid justify-items-center gap-2 @min-[32rem]:mt-8 @min-[32rem]:grid-cols-2 @min-[32rem]:grid-rows-[auto_3.5rem_auto] @min-[32rem]:gap-x-6 @min-[32rem]:px-6">
        <div
          className={`${containerCard} w-full max-w-64 ring-2 ring-orange-700/70 ring-offset-2 ring-offset-fd-background @min-[32rem]:col-start-2 @min-[32rem]:row-start-1 dark:ring-orange-400/80`}
        >
          <Box
            aria-hidden="true"
            className="shrink-0 text-cyan-700 dark:text-cyan-300"
            size={21}
          />
          <div>
            <p className="text-sm font-semibold">User Service</p>
            <p className="text-xs text-fd-muted-foreground">
              контейнер с бэкендом
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 @min-[32rem]:col-start-2 @min-[32rem]:row-start-2 @min-[32rem]:translate-x-12">
          <ArrowDown
            aria-hidden="true"
            className="text-fd-muted-foreground @min-[32rem]:hidden"
            size={16}
          />
          <span className={flowLabel}>Пишет логи</span>
        </div>

        <div className="relative z-10 flex min-h-12 items-center gap-2 rounded-xl bg-slate-950 px-3 text-sm font-semibold text-white shadow-sm @min-[32rem]:col-span-2 @min-[32rem]:row-start-3 dark:bg-slate-800">
          <Folder aria-hidden="true" size={18} />
          Общая папка · логи
        </div>

        <div className="flex items-center gap-1.5 @min-[32rem]:col-start-1 @min-[32rem]:row-start-2 @min-[32rem]:-translate-x-12">
          <ArrowDown
            aria-hidden="true"
            className="text-fd-muted-foreground @min-[32rem]:hidden"
            size={16}
          />
          <span className={flowLabel}>Читает и отправляет</span>
        </div>

        <div
          className={`${containerCard} w-full max-w-64 @min-[32rem]:col-start-1 @min-[32rem]:row-start-1`}
        >
          <Box
            aria-hidden="true"
            className="shrink-0 text-cyan-700 dark:text-cyan-300"
            size={21}
          />
          <div>
            <p className="text-sm font-semibold">Сборщик логов</p>
            <p className="text-xs text-fd-muted-foreground">
              sidecar, второй контейнер
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden @min-[32rem]:grid @min-[32rem]:grid-rows-[1fr_3.5rem_3rem] @min-[32rem]:gap-y-2"
        >
          <div className="relative row-start-2 h-[calc(100%+2rem)]">
            <div className="absolute inset-y-0 right-[calc(25%-0.375rem)] left-[calc(50%+5.625rem)] rounded-br-[3rem] border-r-2 border-b-2 border-fd-muted-foreground after:-bottom-[5px] after:left-px after:absolute after:size-2 after:rotate-45 after:border-b-2 after:border-l-2 after:border-fd-muted-foreground after:content-['']" />
            <div className="absolute inset-y-0 right-[calc(50%+5.625rem)] left-[calc(25%-0.375rem)] rounded-bl-[3rem] border-b-2 border-l-2 border-fd-muted-foreground before:absolute before:left-[-5px] before:top-0 before:size-2 before:rotate-45 before:border-l-2 before:border-t-2 before:border-fd-muted-foreground before:content-['']" />
          </div>
        </div>
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        Ready
      </p>
    </figure>
  );
}
