"use client";
import type { ReactNode } from "react";
import { icons, BookOpen } from "lucide-react";
export type IconProps = {
  icon?: string | ReactNode;
  src?: string;
  size?: number;
  color?: string;
  className?: string;
  /** Accepted for Mintlify-compatible content; every icon renders from lucide. */
  iconType?: string;
  library?: string;
};
export function Icon({
  icon,
  src,
  size = 20,
  color,
  className = "",
}: IconProps) {
  const value = src ?? icon ?? "book-open";
  const name = typeof value === "string" ? value : "";
  const external = /^(https?:\/\/|\/|\.\/|\.\.\/)/.test(name);
  const emoji = /\p{Extended_Pictographic}/u.test(name);
  if (typeof value !== "string")
    return (
      <span className={className} style={{ color }}>
        {value}
      </span>
    );
  if (external)
    return (
      <img
        className={className}
        src={value}
        width={size}
        height={size}
        alt=""
      />
    );
  if (emoji)
    return (
      <span
        className={className}
        style={{ fontSize: size, color }}
        aria-hidden="true"
      >
        {value}
      </span>
    );
  const aliases: Record<string, string> = {
    book: "BookOpen",
    code: "Code",
    terminal: "Terminal",
    bolt: "Zap",
    warning: "TriangleAlert",
    check: "CircleCheck",
    github: "Github",
    "text-align-start": "AlignLeft",
    js: "FileCode",
    python: "FileCode",
  };
  const componentName =
    aliases[value] ??
    value
      .split("-")
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join("");
  const Component = icons[componentName as keyof typeof icons] ?? BookOpen;
  return (
    <Component
      className={className}
      size={size}
      color={color}
      aria-hidden="true"
    />
  );
}
