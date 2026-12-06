import {
  Cloud,
  FileCode,
  GitBranch,
  type LucideIcon,
  Monitor,
  Package,
  UserRound,
  Workflow,
} from "lucide-react";
import { useId } from "react";

const nodes = {
  developers: { label: "Разработчики", icon: UserRound },
  app: { label: "Код приложения", icon: Monitor },
  git: { label: "Git-репозиторий", icon: GitBranch },
  pipeline: { label: "CI/CD-пайплайн", icon: Workflow },
  iac: { label: "Код IaC", icon: FileCode },
  build: { label: "Сборка приложения", icon: Package },
  development: { label: "Development", icon: Cloud },
  staging: { label: "Staging", icon: Cloud },
  production: { label: "Production", icon: Cloud },
} satisfies Record<string, { label: string; icon: LucideIcon }>;

type NodePosition = [
  node: keyof typeof nodes,
  x: number,
  y: number,
  width?: number,
];

type Layout = {
  viewBox: string;
  positions: NodePosition[];
  branch: string;
  arrows: string[];
};

// Positions and paths share the SVG coordinate system. Each card is 72 units tall.
const wide: Layout = {
  viewBox: "0 0 760 304",
  positions: [
    ["developers", 18, 116],
    ["app", 166, 116],
    ["git", 314, 116],
    ["pipeline", 462, 116],
    ["iac", 314, 212],
    ["build", 462, 20],
    ["development", 621, 20],
    ["staging", 621, 116],
    ["production", 621, 212],
  ],
  branch: "M583 152 H602 M602 56 V248",
  arrows: [
    "M139 152 H166",
    "M287 152 H314",
    "M435 152 H462",
    "M435 248 H522.5 V188",
    "M522.5 116 V92",
    "M602 56 H621",
    "M602 152 H621",
    "M602 248 H621",
  ],
};

const narrow: Layout = {
  viewBox: "0 0 340 510",
  positions: [
    ["developers", 19, 16],
    ["app", 19, 104],
    ["git", 19, 192],
    ["pipeline", 19, 280],
    ["iac", 200, 192],
    ["build", 200, 280],
    ["development", 6, 420, 104],
    ["staging", 118, 420, 104],
    ["production", 230, 420, 104],
  ],
  branch: "M79.5 352 V392 M58 392 H282",
  arrows: [
    "M79.5 88 V104",
    "M79.5 176 V192",
    "M79.5 264 V280",
    "M200 228 H170 V305 H140",
    "M140 330 H200",
    "M58 392 V420",
    "M170 392 V420",
    "M282 392 V420",
  ],
};

function Diagram({ layout, className }: { layout: Layout; className: string }) {
  const arrowId = useId();

  return (
    <svg aria-hidden="true" className={className} viewBox={layout.viewBox}>
      <defs>
        <marker
          id={arrowId}
          markerUnits="userSpaceOnUse"
          markerWidth="7"
          markerHeight="8"
          orient="auto"
          refX="7"
          refY="4"
        >
          <path className="fill-fd-primary" d="M0 0 L7 4 L0 8 Z" />
        </marker>
      </defs>

      <g className="fill-none stroke-fd-primary" strokeWidth="1.5">
        <path d={layout.branch} />
        {layout.arrows.map((path) => (
          <path d={path} key={path} markerEnd={`url(#${arrowId})`} />
        ))}
      </g>

      {layout.positions.map(([node, x, y, width = 121]) => {
        const { label, icon: Icon } = nodes[node];
        const center = width / 2;

        return (
          <g key={node} transform={`translate(${x} ${y})`}>
            <rect
              className={
                node === "pipeline"
                  ? "fill-teal-50 stroke-teal-700 dark:fill-cyan-950 dark:stroke-fd-primary"
                  : "fill-fd-card stroke-fd-border"
              }
              height="72"
              rx="10"
              width={width}
            />
            <Icon
              className="text-fd-primary"
              size={22}
              x={center - 11}
              y={13}
            />
            <text
              className="fill-fd-foreground font-medium"
              fontSize="11"
              textAnchor="middle"
              x={center}
              y={54}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function IacDiagram() {
  return (
    <figure
      aria-label="Разработчики помещают код приложения в Git. CI/CD-пайплайн получает код из Git и конфигурацию IaC, собирает приложение и разворачивает его в окружениях Development, Staging и Production."
      className="not-prose @container my-8 rounded-2xl border border-fd-primary"
      role="img"
    >
      <Diagram
        className="hidden h-auto w-full @min-[40rem]:block"
        layout={wide}
      />
      <Diagram
        className="mx-auto block h-auto w-full max-w-[25rem] @min-[40rem]:hidden"
        layout={narrow}
      />
    </figure>
  );
}
