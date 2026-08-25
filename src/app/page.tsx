import HeroSection from "./sections/hero-section";
import MediaSection from "./sections/media-section";
import MessageFromYanSection from "./sections/message-from-yan-section";
import Icon from "./svgs/svg-icon";
import Icon2 from "./svgs/svg-icon2";

export default function Page() {
  return (
    <>
      <button className="w-9.5 h-9.5 border border-solid border-border flex fixed top-6 right-6 z-50 rounded-[50%] justify-center items-center text-muted-foreground [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center bg-background cursor-pointer hover:border-clr-7 hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)]" data-cid="n1" data-component="button" aria-label="Toggle light and dark mode" id="themeToggle">
        <Icon cid={"n2"} />
        {" "}
        <Icon2 cid={"n3"} />
        {" "}
      </button>
      {" "}
      <div className="block max-w-270 mx-auto px-16 max-md:px-6 md:max-lg:px-[2.4rem]" data-cid="n4">
        <HeroSection />
        <MediaSection />
        <MessageFromYanSection />
        {" "}
      </div>
      {" "}
    </>
  );
}
