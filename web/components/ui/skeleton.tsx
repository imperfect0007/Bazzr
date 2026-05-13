"use client";

import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function Skeleton({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded-[var(--radius-md)] bg-gradient-to-r from-neutral-200/80 via-neutral-100 to-neutral-200/80 bg-[length:200%_100%]",
        className
      )}
      {...rest}
    />
  );
}
