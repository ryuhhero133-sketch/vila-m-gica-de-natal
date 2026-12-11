import { useEffect, useState } from "react";
import { Snowflake } from "lucide-react";
import { countdownLabel, daysUntilChristmas } from "@/lib/christmas";
import { cn } from "@/lib/utils";

type ChristmasCountdownProps = {
  compact?: boolean;
  className?: string;
};

export function ChristmasCountdown({ compact = false, className }: ChristmasCountdownProps) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setDays(daysUntilChristmas());
    update();
    const timer = window.setInterval(update, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const label = days === null ? "A magia do Natal está chegando" : countdownLabel(days);

  return (
    <span className={cn("countdown", compact && "is-compact", className)}>
      <Snowflake aria-hidden="true" />
      {label}
    </span>
  );
}
