import Logo2, { type Logo2Data } from "../components/logo2";
import { Logo2_cids } from "../_cids";
import { Logo2_styles } from "../_styles";
const Logo2_data: Logo2Data[] = [
    { ariaLabel: "Product design exploration by Yan Liu", poster: "/assets/cloned/images/d80bb4eb9b2f.jpg", videoSrc: "/assets/cloned/videos/2e28ad6f18c7.mp4" },
    { ariaLabel: "Fabric simulation experiment by Yan Liu", poster: "/assets/cloned/images/dff7c75281f8.jpg", videoSrc: "/assets/cloned/videos/34f7ccb1ad8f.mp4" },
    { ariaLabel: "Generative flower page by Yan Liu", poster: "/assets/cloned/images/e8bd095c953e.jpg", videoSrc: "/assets/cloned/videos/0fc33bbc9b92.mp4" },
    { ariaLabel: "Vibe-coding playlist interface by Yan Liu", poster: "/assets/cloned/images/06cc34fffb96.jpg", videoSrc: "/assets/cloned/videos/6182577b8acf.mp4" },
    { ariaLabel: "Interactive typography experiment by Yan Liu", poster: "/assets/cloned/images/4864b4ccd156.jpg", videoSrc: "/assets/cloned/videos/4d7a5045e90c.mp4" },
    { ariaLabel: "Vibe-coding prototype by Yan Liu", poster: "/assets/cloned/images/600d63a51bca.jpg", videoSrc: "/assets/cloned/videos/e66c8ef4453c.mp4" },
    { ariaLabel: "Falling-text animation by Yan Liu", poster: "/assets/cloned/images/b59ef857001d.jpg", videoSrc: "/assets/cloned/videos/e781551dc9ec.mp4" },
    { ariaLabel: "Generative flower animation by Yan Liu", poster: "/assets/cloned/images/e72bf5d04cec.jpg", videoSrc: "/assets/cloned/videos/d70ecd407976.mp4" }
];
/** Media section. */
export default function MediaSection({ logo2Data = Logo2_data } = {}) {
  return (
    <div className="h-200 min-h-screen block sticky top-0 z-1 pt-16 pb-28 gap-x-[1.1rem] overflow-hidden bg-background max-md:h-[1385.5px] max-md:relative max-md:bottom-0 max-md:inset-x-0 max-md:pt-8 max-md:pb-16 max-lg:gap-x-[0.7rem] max-md:min-h-0 md:max-lg:h-256 md:max-lg:pt-[2.4rem] md:max-lg:pb-[69.1px] 2xl:h-270" data-cid="n39" aria-label="Design and creative-coding experiments by Yan Liu">
      {logo2Data.map((d, i) => <Logo2 key={i} d={d} cids={Logo2_cids[i]} styles={Logo2_styles[i]} />)}
      {" "}
    </div>
  );
}
