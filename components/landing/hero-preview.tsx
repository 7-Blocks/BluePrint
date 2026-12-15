import Image from "next/image";

/** Responsive MacBook Pro showcase framing the Blueprint Visual Editor screenshot. */
export function HeroPreview() {
  return (
    <div className="relative w-full max-w-[1040px] mx-auto">
      {/* Subtle ambient glow behind the MacBook */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-4 rounded-full opacity-80 blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse 68% 52% at 50% 48%, rgba(106, 76, 245, 0.18), rgba(0, 153, 255, 0.08) 48%, transparent 76%)",
        }}
      />

      {/* Aspect-locked MacBook Pro stage (1536 x 1024) */}
      <div className="relative w-full aspect-[1536/1024]">
        {/* Display layer aligned precisely behind the transparent screen cutout */}
        <div
          className="absolute z-0 overflow-hidden flex flex-col justify-between bg-[#090909]"
          style={{
            left: "9.12%",
            top: "9.77%",
            width: "81.77%",
            height: "76.17%",
            containerType: "inline-size",
            backgroundImage:
              "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(106, 76, 245, 0.16), rgba(9, 9, 9, 0.96) 65%, #090909 100%)",
          }}
        >
          {/* Minimal macOS menu bar flanking the top camera notch */}
          <div className="flex items-center justify-between px-[2cqw] pt-[0.55cqw] pb-[0.35cqw] text-[0.95cqw] leading-none text-[#888] select-none">
            <div className="flex items-center gap-[1.2cqw]">
              <span className="font-semibold text-white/90">Blueprint</span>
              <span className="hidden sm:inline text-[#666]">File</span>
              <span className="hidden sm:inline text-[#666]">Edit</span>
              <span className="hidden sm:inline text-[#666]">View</span>
            </div>
            <div className="flex items-center gap-[1cqw] text-[#666]">
              <span className="inline-block w-[0.65cqw] h-[0.65cqw] rounded-full bg-[#22c55e]/80" />
              <span>Workspace</span>
            </div>
          </div>

          {/* Framed desktop window holding the full Visual Editor screenshot */}
          <div className="flex-1 flex items-center justify-center px-[1.4cqw] pb-[1.6cqw] pt-[0.3cqw] min-h-0">
            <div className="w-full rounded-[0.95cqw] border border-[#262626] bg-[#0f0f0f] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
              {/* Window chrome bar */}
              <div className="flex items-center justify-between px-[1.3cqw] py-[0.65cqw] bg-[#141414] border-b border-[#1f1f1f]">
                <div className="flex items-center gap-[0.55cqw]">
                  <span className="w-[0.82cqw] h-[0.82cqw] rounded-full bg-[#ff5f57]" />
                  <span className="w-[0.82cqw] h-[0.82cqw] rounded-full bg-[#febc2e]" />
                  <span className="w-[0.82cqw] h-[0.82cqw] rounded-full bg-[#28c840]" />
                </div>
                <div className="px-[1.8cqw] py-[0.28cqw] rounded-[0.45cqw] bg-[#0b0b0b] border border-[#222] text-[0.9cqw] leading-none text-[#777] tracking-tight truncate max-w-[55%]">
                  blueprint.7block.in/projects/eduflow/editor
                </div>
                <div className="w-[3.6cqw]" aria-hidden="true" />
              </div>

              {/* Editor screenshot fitted without cropping */}
              <Image
                src="/screen.png"
                alt="Blueprint visual project editor showing the EduFlow node canvas"
                width={1891}
                height={891}
                loading="eager"
                sizes="(max-width: 640px) 82vw, (max-width: 1120px) 78vw, 850px"
                className="block w-full h-auto select-none"
              />
            </div>
          </div>
        </div>

        {/* MacBook Pro hardware frame layered on top so bezels and notch frame the screen */}
        <Image
          src="/Macbook.png"
          alt="MacBook Pro mockup displaying Blueprint"
          width={1536}
          height={1024}
          loading="eager"
          sizes="(max-width: 640px) 95vw, (max-width: 1120px) 92vw, 1040px"
          className="relative z-10 block w-full h-auto pointer-events-none select-none"
        />
      </div>
    </div>
  );
}
