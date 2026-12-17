import { Slot } from "@radix-ui/react-slot";
import { cn, isInternalHref } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = ComponentProps<"a"> & {
  asChild?: boolean;
};

export const TextLink = ({
  asChild = false,
  className,
  ...props
}: TextLinkProps) => {
  const classes = cn(
    "text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2",
    className,
  );

  if (asChild) {
    return <Slot className={classes} {...props} />;
  }

  const { href, ...rest } = props;

  if (isInternalHref(href)) {
    return <Link className={classes} href={href} {...rest} />;
  }

  return <a className={classes} {...props} />;
};
