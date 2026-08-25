import type { Logo2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Logo2Data = {
  ariaLabel: string;
  poster: string;
  videoSrc: string;
};
/** A logo. */
export default function Logo2({ d, cids, styles }: { d: Logo2Data; cids: string[]; styles: Logo2Styles }) {
  return (
    <figure data-cid={cids[0]} className={cn("block mb-[1.1rem] origin-[152.797px_0px] max-md:opacity-30 max-lg:mb-[0.7rem] max-md:origin-[163.5px_75px] md:max-lg:origin-[170.008px_75px] 2xl:origin-[152.797px_75px]", styles.className)}>
      <video data-cid={cids[1]} className="w-full h-0 block rounded-md overflow-clip object-contain max-lg:h-37.5 2xl:h-37.5" aria-label={d.ariaLabel} loop muted playsInline poster={d.poster} preload="none" src={d.videoSrc} />
      {" "}
    </figure>
  );
}
