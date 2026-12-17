import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type NavLinkProps = ComponentProps<typeof Link>;

export const NavLink = ({ className, ...props }: NavLinkProps) => (
  <Link
    className={cn(
      "text-[16px] font-semibold hover:underline hover:underline-offset-[6px]",
      className,
    )}
    {...props}
  />
);
