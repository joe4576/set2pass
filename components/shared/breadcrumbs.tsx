import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export type Breadcrumb = {
  href: string;
  label: string;
};

type BreadcrumbsProps = {
  className?: string;
  items: Breadcrumb[];
};

export const Breadcrumbs = ({ className, items }: BreadcrumbsProps) => {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[15px]", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-x-1.5">
              {index > 0 && (
                <ChevronRight
                  size={14}
                  className="text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              {isCurrent ? (
                <span aria-current="page" className="text-muted-foreground">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
