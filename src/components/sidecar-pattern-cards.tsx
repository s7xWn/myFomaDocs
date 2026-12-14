import {
  Box,
  FileText,
  KeyRound,
  LockKeyhole,
  Minus,
  Network,
} from "lucide-react";

const examples = [
  {
    title: "Логи",
    name: "Fluent Bit",
    description: "Собирает логи и отправляет их в общее хранилище.",
    icon: FileText,
  },
  {
    title: "Пароли и ключи",
    name: "Vault Agent",
    description: "Получает секреты из Vault и сохраняет их в общем томе.",
    icon: KeyRound,
  },
  {
    title: "Вход",
    name: "oauth2-proxy",
    description:
      "Пропускает к бэкенду только пользователей, которые вошли в систему.",
    icon: LockKeyhole,
  },
  {
    title: "Сеть",
    name: "Envoy",
    description: "Шифрует трафик и повторяет неудачные запросы.",
    icon: Network,
  },
];

const containerBadge =
  "flex min-w-0 items-center justify-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-2 py-1.5 text-xs font-medium wrap-anywhere";

export function SidecarPatternCards() {
  return (
    <div className="not-prose @container my-5 text-fd-foreground">
      <ul className="grid list-none gap-4 @min-[34rem]:grid-cols-2">
        {examples.map(({ title, name, description, icon: Icon }) => (
          <li
            className="flex min-w-0 flex-col rounded-2xl border border-fd-border bg-fd-card p-4 shadow-sm"
            key={name}
          >
            <div className="flex items-start gap-2.5">
              <Icon
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-fd-primary"
                size={20}
              />
              <div>
                <h3 className="font-semibold leading-tight">{title}</h3>
                <p className="mt-0.5 font-mono text-xs text-fd-muted-foreground">
                  {name}
                </p>
              </div>
            </div>

            <p className="mt-2 mb-4 text-sm text-fd-muted-foreground">
              {description}
            </p>

            <div className="relative mt-auto grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 rounded-xl border border-dashed border-fd-border bg-fd-muted/50 px-2 pt-3 pb-2">
              <span className="absolute -top-2 left-2 rounded-full border border-fd-border bg-fd-card px-1.5 text-xs leading-none text-fd-muted-foreground">
                Pod
              </span>
              <span className={`${containerBadge} justify-self-start`}>
                <Box
                  aria-hidden="true"
                  className="shrink-0 text-fd-primary"
                  size={14}
                />
                бэкенд
              </span>
              <Minus
                aria-hidden="true"
                className="shrink-0 text-fd-muted-foreground"
                size={14}
              />
              <span className={`${containerBadge} justify-self-end`}>
                <Box
                  aria-hidden="true"
                  className="shrink-0 text-fd-primary"
                  size={14}
                />
                {name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
