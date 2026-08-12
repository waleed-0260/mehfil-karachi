import { cn } from "@/lib/utils";

export function JaaliDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("jaali-pattern-divider relative w-full", className)}
      aria-hidden="true"
    >
      <div className="jaali-divider" />
    </div>
  );
}
