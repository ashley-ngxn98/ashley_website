import Icon4 from "../svgs/svg-icon4";
import Icon5 from "../svgs/svg-icon5";
import Icon6 from "../svgs/svg-icon6";
import Icon7 from "../svgs/svg-icon7";
import Icon8 from "../svgs/svg-icon8";
/** Message From Yan section. */
export default function MessageFromYanSection() {
  return (
    <section className="h-200 min-h-screen flex sticky top-0 z-2 py-20 px-16 flex-col justify-center items-center gap-[2.4rem] overflow-hidden bg-background max-md:h-[19.65rem] max-md:relative max-md:bottom-0 max-md:inset-x-0 max-md:pt-12 max-md:pb-16 max-md:px-5 max-md:gap-[1.4rem] max-md:min-h-0 max-md:[overflow-x:initial] max-md:[overflow-y:initial] md:max-lg:h-256 md:max-lg:py-[3.3625rem] md:max-lg:px-[2.4rem] md:max-lg:gap-[30.7px] 2xl:h-270" data-cid="n56" aria-label="Now playing: a message from Yan">
      <div className="w-100 flex relative pt-3.5 pr-6 pb-1.5 pl-33.5 rounded-[20px] items-center bg-clr-0 shadow-[var(--clr-1)_0px_6px_20px_0px] max-md:w-82.5 max-md:pt-[5.8625rem] max-md:pb-4 max-md:px-5.5 max-md:flex-col" data-cid="n57" id="player">
        <div className="w-39.5 h-39.5 block absolute top-[3.8125rem] -left-12 min-w-0 rounded-[50%] overflow-hidden shadow-[var(--clr-2)_0px_8px_22px_0px] transform-[matrix(1,0,0,1,0,-79)] max-md:w-[10.3125rem] max-md:h-[10.3125rem] max-md:top-0 max-md:left-[10.3125rem] max-md:transform-[matrix(1,0,0,1,-82.5,-82.5)] md:max-lg:top-15" data-cid="n58">
          <img className="w-39.5 h-39.5 block overflow-clip object-cover [animation-name:cdspin] [animation-duration:7s] [animation-timing-function:linear] [animation-iteration-count:infinite] max-md:w-[10.3125rem] max-md:h-[10.3125rem]" data-cid="n59" data-component="image" alt="Album cover: a chrome safety pin spelling 'design' with charms" src="/assets/cloned/images/989a429193ec.jpg" />
          {" "}
          <span className="w-6 h-6 block absolute top-[4.9375rem] left-[4.9375rem] rounded-[50%] bg-background shadow-[var(--clr-3)_0px_0px_0px_1px] transform-[matrix(1,0,0,1,-12,-12)] max-md:top-[82.5px] max-md:left-[82.5px]" data-cid="n60" />
          {" "}
        </div>
        {" "}
        <div className="w-full block min-w-0 grow" data-cid="n61">
          <div className="flex justify-between items-start gap-2.5" data-cid="n62">
            <div className="block" data-cid="n63">
              <p className="block text-color-001 text-[0.9375rem] leading-[1.125rem] max-md:text-[0.8125rem] max-md:leading-[1rem] md:max-lg:text-sm md:max-lg:leading-[1.0625rem]" data-cid="n64">
                Message
              </p>
              {" "}
              <p className="block mt-0.5 text-clr-4 text-xs leading-[1.1875rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem] md:max-lg:leading-[1.125rem]" data-cid="n65">
                From Yan
              </p>
              {" "}
            </div>
            {" "}
            <button className="flex py-0.5 rounded-[50%] justify-center items-center shrink-0 text-clr-5 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer hover:border-color-001 hover:text-color-001 hover:outline-color-001 hover:[text-decoration-color:var(--color-001)] focus:border-clr-9 focus:text-clr-9 focus:outline-clr-9 focus:[text-decoration-color:var(--clr-9)]" data-cid="n66" data-component="button" aria-label="Mute" id="muteBtn" type="button">
              <Icon4 cid={"n67"} />
              {" "}
              <Icon5 cid={"n68"} />
              {" "}
            </button>
            {" "}
          </div>
          {" "}
          <div className="h-[0.3125rem] block relative mt-4 mr-1.5 mb-[0.4375rem] rounded-[999px] bg-clr-6 cursor-pointer max-md:mt-3 max-md:mb-1.5" data-cid="n69" aria-label="Seek" aria-valuemax="100" aria-valuemin="0" aria-valuenow="0" id="progress" role="slider">
            <div className="w-1.5 h-full block absolute top-0 min-w-1.5 rounded-[999px] bg-color-001 after:content-[''] after:block after:absolute after:top-[2.5px] after:-right-3 after:bottom-[-9.5px] after:left-1.5 after:w-3 after:h-3 after:bg-color-001 after:transform-[matrix(1,0,0,1,-6,-6)] after:origin-[6px_6px] after:rounded-tl-[50%]" data-cid="n70" id="progressFill" />
            {" "}
          </div>
          {" "}
          <div className="flex justify-between items-center" data-cid="n71">
            <button className="h-7 flex -ml-1 py-1 rounded-[50%] justify-center items-center text-color-001 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer hover:transform-[matrix(1.06,0,0,1.06,0,0)]" data-cid="n72" data-component="button" aria-label="Love" aria-pressed="false" id="heartLeft" type="button">
              <Icon6 cid={"n73"} />
              {" "}
            </button>
            {" "}
            <button className="h-[2.1875rem] flex p-1 rounded-[50%] justify-center items-center text-color-001 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer hover:transform-[matrix(1.06,0,0,1.06,0,0)]" data-cid="n74" data-component="button" aria-label="Play" id="playBtn" type="button">
              <Icon7 cid={"n75"} />
              {" "}
              <Icon8 cid={"n76"} />
              {" "}
            </button>
            {" "}
            <button className="h-7 flex py-1 rounded-[50%] justify-center items-center text-color-001 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer hover:transform-[matrix(1.06,0,0,1.06,0,0)]" data-cid="n77" data-component="button" aria-label="Love" aria-pressed="false" id="heartRight" type="button">
              <Icon6 cid={"n78"} />
              {" "}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
