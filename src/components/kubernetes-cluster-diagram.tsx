import {
  CalendarClock,
  Database,
  Server,
  Settings,
  ShipWheel,
} from "lucide-react";
import { useId } from "react";

const cards = {
  etcd: { label: "etcd", detail: "Хранит состояние", icon: Database },
  api: {
    label: "API server",
    detail: "Обрабатывает запросы",
    icon: ShipWheel,
  },
  controllers: {
    label: "Контроллеры",
    detail: "Сверяют план и факт",
    icon: Settings,
  },
  scheduler: {
    label: "Scheduler",
    detail: "Выбирает узел",
    icon: CalendarClock,
  },
  kubelet: { label: "kubelet", icon: Server },
} as const;

type Box = [x: number, y: number, width: number, height: number];

type Layout = {
  viewBox: string;
  cluster: Box;
  controlPlane: Box;
  workers: Box;
  firstWorker: Box;
  secondWorker: Box;
  command: Box;
  positions: Record<keyof typeof cards, Box>;
  runtime: Box;
  ready: Box;
  assignment: Box;
  status: Box;
  arrows: string[];
  statusArrow: string;
};

const wide: Layout = {
  viewBox: "0 0 920 398",
  cluster: [2, 60, 916, 336],
  controlPlane: [17, 100, 434, 281],
  workers: [586, 100, 317, 281],
  firstWorker: [598, 137, 293, 172],
  secondWorker: [598, 322, 293, 46],
  command: [199, 9, 232, 36],
  positions: {
    etcd: [32, 148, 166, 70],
    api: [224, 148, 202, 70],
    controllers: [32, 292, 192, 70],
    scheduler: [239, 292, 187, 70],
    kubelet: [613, 174, 263, 57],
  },
  runtime: [613, 257, 128, 34],
  ready: [774, 257, 102, 34],
  assignment: [450, 154, 127, 24],
  status: [466, 224, 95, 24],
  arrows: [
    "M315 45 V145",
    "M221 176 H201",
    "M201 193 H221",
    "M128 289 V251 H249 V221",
    "M332 289 V221",
    "M429 184 H610",
    "M677 234 V254",
    "M744 274 H771",
  ],
  statusArrow: "M610 211 H429",
};

const narrow: Layout = {
  viewBox: "0 0 360 665",
  cluster: [2, 60, 356, 603],
  controlPlane: [12, 100, 336, 230],
  workers: [12, 404, 336, 246],
  firstWorker: [23, 439, 313, 151],
  secondWorker: [23, 600, 313, 39],
  command: [162, 9, 186, 36],
  positions: {
    etcd: [24, 142, 128, 63],
    api: [177, 142, 148, 63],
    controllers: [24, 250, 140, 65],
    scheduler: [177, 250, 148, 65],
    kubelet: [35, 473, 288, 46],
  },
  runtime: [35, 542, 128, 32],
  ready: [205, 542, 118, 32],
  assignment: [198, 341, 127, 24],
  status: [230, 370, 95, 24],
  arrows: [
    "M251 45 V139",
    "M174 165 H155",
    "M155 181 H174",
    "M94 247 V226 H206 V208",
    "M251 247 V208",
    "M328 165 H335 V485 H326",
    "M99 522 V539",
    "M166 558 H202",
  ],
  statusArrow: "M326 507 H344 V189 H328",
};

const surfaces = {
  cluster: "fill-fd-background stroke-blue-300 dark:stroke-blue-900",
  controlPlane:
    "fill-blue-50 stroke-blue-200 dark:fill-blue-950/30 dark:stroke-blue-900",
  workers: "fill-fd-muted stroke-fd-border",
  card: "fill-fd-card stroke-fd-border",
  command: "fill-slate-950 stroke-slate-700",
  runtime:
    "fill-blue-100 stroke-blue-200 dark:fill-blue-950 dark:stroke-blue-800",
  ready:
    "fill-emerald-100 stroke-emerald-200 dark:fill-emerald-950 dark:stroke-emerald-800",
};

function Surface({
  box: [x, y, width, height],
  tone,
  radius = 15,
}: {
  box: Box;
  tone: keyof typeof surfaces;
  radius?: number;
}) {
  return (
    <rect
      className={surfaces[tone]}
      height={height}
      rx={radius}
      strokeDasharray={tone === "cluster" ? "4 3" : undefined}
      width={width}
      x={x}
      y={y}
    />
  );
}

function Heading({ box: [x, y], children }: { box: Box; children: string }) {
  return (
    <text
      className="fill-fd-foreground font-semibold"
      fontSize="16"
      x={x + 14}
      y={y + 23}
    >
      {children}
    </text>
  );
}

function Badge({
  box: [x, y, width, height],
  tone,
  children,
}: {
  box: Box;
  tone: "card" | "command" | "ready" | "runtime";
  children: string;
}) {
  const textColor = {
    card: "fill-fd-foreground",
    command: "fill-slate-100 font-mono",
    ready: "fill-emerald-800 font-mono dark:fill-emerald-200",
    runtime: "fill-blue-800 font-mono dark:fill-blue-200",
  }[tone];
  const fontSize = { card: 12, command: 15, ready: 13, runtime: 13 }[tone];

  return (
    <>
      <Surface
        box={[x, y, width, height]}
        radius={tone === "card" ? 12 : 11}
        tone={tone}
      />
      <text
        className={textColor}
        dominantBaseline="central"
        fontSize={fontSize}
        textAnchor="middle"
        x={x + width / 2}
        y={y + height / 2}
      >
        {children}
      </text>
    </>
  );
}

function ComponentCard({ name, box }: { name: keyof typeof cards; box: Box }) {
  const { label, icon: Icon } = cards[name];
  const card = cards[name];
  const detail = "detail" in card ? card.detail : undefined;
  const [x, y, , height] = box;
  const titleY = detail ? y + 26 : y + height / 2 + 5;

  return (
    <>
      <Surface box={box} tone="card" />
      <Icon
        className={
          name === "api"
            ? "text-blue-600 dark:text-blue-400"
            : "text-orange-700 dark:text-orange-300"
        }
        size={17}
        x={x + 11}
        y={titleY - 14}
      />
      <text
        className="fill-fd-foreground font-semibold"
        fontSize="15"
        x={x + 34}
        y={titleY}
      >
        {label}
      </text>
      {detail && (
        <text
          className="fill-fd-muted-foreground"
          fontSize="11"
          x={x + 11}
          y={titleY + 19}
        >
          {detail}
        </text>
      )}
    </>
  );
}

function Diagram({ layout, className }: { layout: Layout; className: string }) {
  const arrowId = useId();
  const statusId = useId();

  return (
    <svg aria-hidden="true" className={className} viewBox={layout.viewBox}>
      <defs>
        <marker
          id={arrowId}
          markerWidth="7"
          markerHeight="7"
          orient="auto"
          refX="5"
          refY="3"
        >
          <path
            className="fill-blue-600 dark:fill-blue-400"
            d="M0 0 L6 3 L0 6 Z"
          />
        </marker>
        <marker
          id={statusId}
          markerWidth="7"
          markerHeight="7"
          orient="auto"
          refX="5"
          refY="3"
        >
          <path
            className="fill-emerald-700 dark:fill-emerald-400"
            d="M0 0 L6 3 L0 6 Z"
          />
        </marker>
      </defs>

      <Surface box={layout.cluster} radius={19} tone="cluster" />
      <Surface box={layout.controlPlane} radius={19} tone="controlPlane" />
      <Surface box={layout.workers} radius={19} tone="workers" />
      <Surface box={layout.firstWorker} tone="card" />
      <Surface box={layout.secondWorker} tone="card" />

      <g
        className="fill-none stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="1.5"
      >
        {layout.arrows.map((path) => (
          <path d={path} key={path} markerEnd={`url(#${arrowId})`} />
        ))}
        <path
          className="stroke-emerald-700 dark:stroke-emerald-400"
          d={layout.statusArrow}
          markerEnd={`url(#${statusId})`}
        />
      </g>

      <Heading box={layout.cluster}>Кластер Kubernetes</Heading>
      <Heading box={layout.controlPlane}>Control Plane</Heading>
      <Heading box={layout.workers}>Worker nodes</Heading>
      <Heading box={layout.firstWorker}>Worker node 01</Heading>
      <Heading box={layout.secondWorker}>Worker node 02</Heading>

      {(Object.keys(cards) as (keyof typeof cards)[]).map((name) => (
        <ComponentCard box={layout.positions[name]} key={name} name={name} />
      ))}

      <Badge box={layout.command} tone="command">
        $ kubectl get nodes
      </Badge>
      <Badge box={layout.assignment} tone="card">
        Назначение Pod
      </Badge>
      <Badge box={layout.status} tone="card">
        Статус Pod
      </Badge>
      <Badge box={layout.runtime} tone="runtime">
        containerd
      </Badge>
      <Badge box={layout.ready} tone="ready">
        Pod Ready
      </Badge>
    </svg>
  );
}

export function KubernetesClusterDiagram() {
  return (
    <figure
      aria-label="Схема кластера Kubernetes. Команда kubectl get nodes обращается к API Server. API Server хранит состояние в etcd. Контроллеры создают Pod через API Server, а scheduler записывает назначение узла. Kubelet на рабочем узле получает назначение, запускает контейнеры через containerd и передаёт статус Pod обратно в API Server."
      className="not-prose @container my-8"
      role="img"
    >
      <Diagram
        className="hidden h-auto w-full @min-[42rem]:block"
        layout={wide}
      />
      <Diagram
        className="mx-auto block h-auto w-full max-w-[25rem] @min-[42rem]:hidden"
        layout={narrow}
      />
    </figure>
  );
}
