import type { ReactNode } from "react";
import type { LogoStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type LogoData = {
  ariaLabel: string;
  href: string;
  label: string;
  fill: string;
  icon: ReactNode;
  stroke?: string;
  strokeWidth?: string;
  strokeLinejoin?: string;
};
/** A logo. */
export default function Logo({ d, cids, styles }: { d: LogoData; cids: string[]; styles: LogoStyles }) {
  return (
    <a data-cid={cids[0]} className={cn("flex items-center text-muted-foreground cursor-pointer hover:border-foreground hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)]", styles.className)} data-component="link" aria-label={d.ariaLabel} href={d.href} rel="noopener" target="_blank" title={d.label}>
      {" "}
      <svg data-cid={cids[1]} className={cn("w-auto h-[1.1875rem] block overflow-hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]", styles.className2)} data-component="icon" aria-hidden="true" fill={d.fill} viewBox="0 0 24 24" stroke={d.stroke} strokeWidth={d.strokeWidth} strokeLinejoin={d.strokeLinejoin}>{d.icon}</svg>
      {" "}
    </a>
  );
}
