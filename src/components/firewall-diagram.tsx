import { Box, Cloud, Globe, Server, ShipWheel } from "lucide-react";
import type { ReactNode } from "react";

type FirewallLayerProps = {
  className: string;
  icon: ReactNode;
  label: string;
};

function FirewallLayer({ className, icon, label }: FirewallLayerProps) {
  return (
    <div className={`absolute rounded-2xl border border-dashed ${className}`}>
      <div className="absolute top-0 left-3 inline-flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-current bg-[#141c1a] px-3 py-1 text-[0.6875rem] leading-4 font-semibold">
        {icon}
        {label}
      </div>
    </div>
  );
}

const gates = [
  "left-[17%] bg-blue-400",
  "left-[29%] bg-teal-400",
  "left-[47%] bg-amber-400",
  "left-[66%] bg-violet-400",
];

const dockerLabels = [
  { label: "DNAT", position: "top-[40%] left-[51%] -rotate-3" },
  { label: "DOCKER-USER", position: "top-[51%] left-[50%] rotate-3" },
  { label: "DOCKER", position: "top-[71%] left-[51%] -rotate-3" },
];

const k8sLabels = [
  { label: "NetworkPolicy", position: "top-[51%] left-[70%]" },
  { label: "kube-proxy", position: "top-[65%] left-[70%]" },
];

export function FirewallDiagram() {
  return (
    <figure className="not-prose my-8 min-w-0">
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111917]">
        <div
          className="relative aspect-[2.45] min-w-[42rem] bg-[linear-gradient(#ffffff06_1px,transparent_1px),linear-gradient(90deg,#ffffff06_1px,transparent_1px)] bg-size-[1.5rem_1.5rem]"
          role="img"
          aria-label="Интернет-трафик проходит через облачную группу безопасности и правила Linux-сервера. Внутри показаны правила Docker и условный слой Kubernetes."
        >
          <FirewallLayer
            className="inset-[10%_1.5%_5%_17%] border-blue-400/65 bg-blue-400/5 text-blue-300"
            icon={<Cloud size={13} />}
            label="Облако · группа безопасности"
          />
          <FirewallLayer
            className="inset-[20%_3.5%_10%_29%] border-teal-400/65 bg-teal-400/5 text-teal-300"
            icon={<Server size={13} />}
            label="Сервер · ufw / firewalld / iptables"
          />
          <FirewallLayer
            className="inset-[31%_6%_16%_47%] border-amber-400/65 bg-amber-400/5 text-amber-300"
            icon={<Box size={13} />}
            label="Docker"
          />
          <FirewallLayer
            className="inset-[42%_8%_22%_66%] border-violet-400/65 bg-violet-400/8 text-violet-300"
            icon={<ShipWheel size={13} />}
            label="Kubernetes"
          />

          <div className="absolute top-[61%] right-[17%] left-[10%] border-t border-dashed border-slate-300/60" />
          <div className="absolute top-[61%] left-[1%] z-10 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-[#1b2321] px-2.5 py-1 text-xs leading-4 font-semibold text-slate-100">
            <Globe size={13} /> Интернет
          </div>
          {gates.map((gate) => (
            <span
              key={gate}
              className={`absolute top-[61%] h-[14%] w-1.5 -translate-1/2 rounded-full ${gate}`}
            />
          ))}
          <span className="absolute top-[61%] left-[20.5%] h-2.5 w-4 -translate-1/2 rounded-full bg-teal-200 shadow-[0_0_0_4px_#2dd4bf40,0_0_14px_#2dd4bf]" />

          {dockerLabels.map(({ label, position }) => (
            <span
              key={label}
              className={`absolute z-10 rounded-full bg-amber-300 px-2.5 py-1 font-mono text-[0.625rem] leading-4 font-bold text-amber-950 shadow-md ${position}`}
            >
              {label}
            </span>
          ))}
          {k8sLabels.map(({ label, position }) => (
            <span
              key={label}
              className={`absolute z-10 rounded-full bg-violet-300 px-2.5 py-1 font-mono text-[0.625rem] leading-4 font-bold text-amber-950 shadow-md ${position}`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-fd-muted-foreground">
        Схема показывает возможные слои фильтрации. Docker с бэкендом iptables
        перенаправляет трафик опубликованного порта до обработки обычных правил
        UFW для входящего трафика. Kubernetes показан как возможный слой
        развёртывания.{" "}
        <a
          className="underline underline-offset-2"
          href="https://docs.docker.com/engine/network/packet-filtering-firewalls/#docker-and-ufw"
        >
          Документация Docker
        </a>
      </figcaption>
    </figure>
  );
}
