import Icon3 from "../svgs/svg-icon3";
import Logo, { type LogoData } from "../components/logo";
import { Logo_cids } from "../_cids";
import { Logo_styles } from "../_styles";
const Logo_data: LogoData[] = [
    { ariaLabel: "X", href: "https://x.com/yanliudesign", label: "X", fill: "currentColor", icon: <>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </> },
    { ariaLabel: "Threads", href: "https://www.threads.com/@yanliudesign", label: "Threads", fill: "currentColor", icon: <>
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.781 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.36-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.756-.513-.583-1.308-.881-2.359-.89h-.029c-.844 0-1.99.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.32.144 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
        </> },
    { ariaLabel: "Figma", href: "https://www.figma.com/@yanliu", label: "Figma", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", icon: <>
        <path d="M8.5 24a3.75 3.75 0 0 0 3.75-3.75V16.5H8.5a3.75 3.75 0 1 0 0 7.5zM4.75 12.25A3.75 3.75 0 0 1 8.5 8.5h3.75v7.5H8.5a3.75 3.75 0 0 1-3.75-3.75zM4.75 4.75A3.75 3.75 0 0 1 8.5 1h3.75v7.5H8.5a3.75 3.75 0 0 1-3.75-3.75zM12.25 1H16a3.75 3.75 0 1 1 0 7.5h-3.75zM19.75 12.25a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0z" />
        </> },
    { ariaLabel: "Unsplash", href: "https://unsplash.com/@yanliudesign", label: "Unsplash", fill: "currentColor", icon: <>
        <path d="M7.5 6.75V0h9v6.75h-9zm9 3.75H24V24H0V10.5h7.5v6.75h9V10.5z" />
        </> },
    { ariaLabel: "LinkedIn", href: "https://www.linkedin.com/in/uwyanliudesign", label: "LinkedIn", fill: "currentColor", icon: <>
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
        </> }
];
/** Hero section — the page's lead block. */
export default function HeroSection({ logos = Logo_data } = {}) {
  return (
    <section className="h-200 flex sticky top-0 z-0 py-24 flex-col justify-center max-md:h-203 max-md:py-12 md:max-lg:h-256 md:max-lg:py-[3.8375rem] 2xl:h-270" data-cid="n5">
      <div className="block max-w-170 mx-auto text-left" data-cid="n6">
        <h1 className="block mb-[1.2rem] text-[3.625rem] font-semibold leading-[5.75rem] tracking-[-1.15px] whitespace-nowrap text-nowrap max-md:text-2xl max-md:leading-[2.375rem] max-md:tracking-[-0.48px] md:max-lg:text-[2.875rem] md:max-lg:leading-[4.625rem] md:max-lg:tracking-[-0.92px]" data-cid="n7" data-component="heading">
          {"I'm "}
          <span className="inline-block cursor-pointer" data-cid="n8" id="nameSwap">
            <span className="inline-block whitespace-pre" data-cid="n9">
              Y
            </span>
            <span className="inline-block whitespace-pre" data-cid="n10">
              a
            </span>
            <span className="inline-block whitespace-pre" data-cid="n11">
              n
            </span>
            <span className="inline-block align-middle text-[2.5rem] font-normal leading-[4.0625rem] whitespace-pre max-md:text-[1.0625rem] max-md:leading-[1.6875rem] md:max-lg:text-[2rem] md:max-lg:leading-[3.25rem]" data-cid="n12">
              (彦)
            </span>
            <span className="inline-block whitespace-pre" data-cid="n13">
              {" "}
            </span>
            <span className="inline-block italic whitespace-pre" data-cid="n14">
              L
            </span>
            <span className="inline-block italic whitespace-pre" data-cid="n15">
              i
            </span>
            <span className="inline-block italic whitespace-pre" data-cid="n16">
              u
            </span>
          </span>
          .
        </h1>
        {" "}
        <nav className="flex mb-[2.4rem] flex-wrap items-center gap-[1.4rem]" data-cid="n17" data-component="nav" aria-label="Social links">
          <a className="flex items-center text-muted-foreground cursor-pointer hover:border-foreground hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)] hover:transform-[matrix(1,0,0,1,0,-1.96706)] focus:border-muted-foreground focus:outline-muted-foreground focus:[text-decoration-color:var(--muted-foreground)] focus:transform-[matrix(1,0,0,1,0,-0.031707)]" data-cid="n18" data-component="link" aria-label="Portfolio" href="https://yanliuportfolio.vercel.app/" rel="noopener" target="_blank" title="Portfolio">
            {" "}
            <Icon3 cid={"n19"} />
            {" "}
          </a>
          {" "}
          <a className="flex items-center text-muted-foreground cursor-pointer hover:border-foreground hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)] hover:transform-[matrix(1,0,0,1,0,-1.96705)] focus:border-muted-foreground focus:outline-muted-foreground focus:[text-decoration-color:var(--muted-foreground)] focus:transform-[matrix(1,0,0,1,0,-0.0315007)]" data-cid="n20" data-component="link" aria-label="Vibe coding playlist" href="https://vibecodingplaylist.vercel.app/" rel="noopener" target="_blank" title="Vibe coding playlist">
            {" "}
            <span className="block [font-family:'Material_Symbols_Outlined'] text-[1.375rem] leading-5.5 whitespace-nowrap text-nowrap [font-feature-settings:'liga'] hover:border-muted-foreground hover:text-muted-foreground hover:outline-muted-foreground hover:[text-decoration-color:var(--muted-foreground)] focus:border-muted-foreground focus:text-muted-foreground focus:outline-muted-foreground focus:[text-decoration-color:var(--muted-foreground)]" data-cid="n21" aria-hidden="true">
              album
            </span>
            {" "}
          </a>
          {logos.map((d, i) => <Logo key={i} d={d} cids={Logo_cids[i]} styles={Logo_styles[i]} />)}
          {" "}
        </nav>
        {" "}
        <div className="block" data-cid="n32">
          <p className="block text-color-002 text-[0.9375rem] leading-6" data-cid="n33">
            {" I like the space between "}
            <span className="inline text-foreground italic" data-cid="n34">
              “what if?”
            </span>
            {" and "}
            <span className="inline text-foreground italic" data-cid="n35">
              “wait, this actually works.”
            </span>
            {" That’s where I sketch, prototype, test, and turn ambiguous ideas into simple, useful, and natural experiences. "}
          </p>
          {" "}
          <p className="block mt-[1.1rem] text-color-002 text-[0.9375rem] leading-6" data-cid="n36">
            {" My path has wandered through "}
            <span className="inline px-[2.3px] rounded-xs text-color-001 whitespace-nowrap text-nowrap bg-primary" data-cid="n37">
              law, robotics, and design
            </span>
            {" - not as a straight line, but as a collection of lenses I use to understand complex systems, shape stories, and build things from 0 to 1. "}
          </p>
          {" "}
          <p className="block mt-[1.1rem] text-color-002 text-[0.9375rem] leading-6" data-cid="n38">
            {" I live in Seattle, where I’m constantly inspired by nature: the quiet rain, soft light, flowers, mountains, water, and all the little details that make the world feel calm, curious, and alive. "}
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
