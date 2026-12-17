"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type LogoProps = Omit<ComponentProps<typeof Link>, "href">;

export const Logo = ({ className, onClick, ...props }: LogoProps) => {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      pathname !== "/" ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  };

  return (
    <Link
      href="/"
      className={cn(
        "inline-block w-[166px] shrink-0 min-[1100px]:w-[190px]",
        className,
      )}
      aria-label="Set2Pass home"
      onClick={handleClick}
      {...props}
    >
      <img
        className="w-full"
        src="/images/set2pass.webp"
        alt="Set2Pass"
        width="1300"
        height="275"
      />
    </Link>
  );
};
