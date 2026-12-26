import { useRef, useState } from "react";

import { APP_TITLE } from "@/lib/app-config";

export function meta() {
  return [
    { title: APP_TITLE },
    { name: "description", content: `${APP_TITLE} app canvas` },
  ];
}

const fontFamily = 'SF Pro, -apple-system, Roboto, Helvetica, sans-serif';
const songSrc =
  "https://cdn.builder.io/o/assets%2Fa4450d4554c54466bac0acd9d365e051%2F5d44624293da49e1b267fab619a729c9?alt=media&token=b5473fe9-86f1-4bdc-906b-e8992501fa13&apiKey=a4450d4554c54466bac0acd9d365e051";

export default function HomeRoute() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function toggleSong() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }

  return (
    <main
      className="flex min-h-screen w-full items-center justify-center bg-white p-6"
      style={{ fontFamily }}
    >
      <article className="flex w-full max-w-[455px] items-stretch text-black">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/93128354353134caf89f7d314822c544689c9617?width=342"
          alt=""
          className="fade-in-left w-[37.6%] shrink-0 object-cover"
        />
        <div className="fade-in flex min-w-0 flex-1 flex-col pl-3">
          <h1 className="h-10 text-black">
            <span className="text-[40px] font-semibold leading-none">D</span>
            <span className="text-[36px] font-semibold leading-none"> </span>
            <span className="text-base font-semibold leading-none">外 다희</span>
          </h1>

          <p className="mt-1 text-sm leading-normal">
            衆生は、無始の昔から生死の長い夜を輪廻転生し、苦しみの根本を知らない。
          </p>

          <a
            href="https://asked.kr/profile/wuac"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 w-fit text-[15px] text-black"
            style={{ fontWeight: 274 }}
          >
            ASK
          </a>
          <audio
            ref={audioRef}
            src={songSrc}
            loop
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          <div className="mt-2 h-px w-full bg-black" />

          <div className="mt-[11px] text-[15px] leading-normal">
            <p className="font-medium text-black">
              ㈠ 성인 여성 ㈡ OC X OC
              <br />
              ㈢ 유입 제한 명단 有
            </p>
            <p className="text-[10px] text-[#A3A3A3]">
              ⁺ 고유림 안수호 김탄 성준수 한유진 김유연
            </p>
            <p className="font-medium text-black">㈣ 측석에 결속된 소녀 有</p>
          </div>

          <button
            type="button"
            onClick={toggleSong}
            aria-pressed={isPlaying}
            className="mt-auto cursor-pointer self-end pt-4 text-xs leading-normal text-black"
          >
            MUSIC
          </button>
        </div>
      </article>
    </main>
  );
}
