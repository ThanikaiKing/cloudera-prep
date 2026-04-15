"use client";

import { cn } from "@/lib/utils";

interface CheckItemProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  href?: string;
}

export default function CheckItem({ label, checked, onToggle, href }: CheckItemProps) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      <button
        onClick={onToggle}
        className={cn(
          "shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center text-xs transition-colors",
          checked
            ? "bg-green-500 border-green-500 text-white"
            : "border-muted-foreground/40 hover:border-primary"
        )}
      >
        {checked && "✓"}
      </button>
      {href ? (
        <a
          href={href}
          className={cn(
            "text-sm hover:underline",
            checked && "line-through text-muted-foreground"
          )}
        >
          {label}
        </a>
      ) : (
        <span
          className={cn(
            "text-sm",
            checked && "line-through text-muted-foreground"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
