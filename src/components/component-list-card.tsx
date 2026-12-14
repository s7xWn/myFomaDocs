import { Fragment, type ReactNode } from "react";

type ComponentListCardProps = {
  title: string;
  icon?: ReactNode;
  items: readonly {
    id: string;
    label: ReactNode;
    description: ReactNode;
  }[];
};

export function ComponentListCard({
  title,
  icon,
  items,
}: ComponentListCardProps) {
  return (
    <div className="not-prose my-4 rounded-2xl border border-fd-border bg-fd-card px-4 py-3.5 shadow-sm">
      <p className="mb-2 flex items-center gap-2 font-semibold text-fd-foreground">
        {icon != null && (
          <span
            aria-hidden="true"
            className="shrink-0 text-orange-700 dark:text-orange-300"
          >
            {icon}
          </span>
        )}
        {title}
      </p>
      <dl className="grid grid-cols-[minmax(6.75rem,1fr)_2fr] gap-x-4 gap-y-1 text-sm leading-6 wrap-anywhere [&_a]:text-fd-primary [&_a]:underline [&_a]:underline-offset-2">
        {items.map(({ id, label, description }) => (
          <Fragment key={id}>
            <dt className="font-mono font-medium text-fd-foreground">
              {label}
            </dt>
            <dd className="m-0 text-fd-muted-foreground">{description}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
