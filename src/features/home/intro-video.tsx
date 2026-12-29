"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";

const POSTER = "/intro/poster.jpg";

/** 누르면 소개 영상을 창에서 재생하는 카드 */
export function IntroVideo() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const video = videoRef.current;
    // 떠난 화면은 숨겨진 채 남아서, 멈추지 않으면 소리가 계속 난다.
    return () => video?.pause();
  }, []);

  function open() {
    dialogRef.current?.showModal();
    // 브라우저가 자동 재생을 막아도 재생 버튼이 있어서 그대로 둔다.
    videoRef.current?.play().catch(() => {});
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="flex w-full flex-col gap-5 rounded-lg border border-default bg-surface p-4 text-left shadow-card transition-[translate] hover:-translate-y-1 motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-7"
      >
        <span className="relative aspect-video w-full shrink-0 overflow-hidden rounded-md sm:w-60">
          <Image
            src={POSTER}
            alt=""
            fill
            sizes="(min-width: 640px) 240px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-surface text-brand shadow-raised">
            <Icon name="play" />
          </span>
        </span>
        <span className="flex flex-col gap-1 px-2 pb-2 sm:p-0">
          <span className="text-title-m">영상으로 만나는 TYPE:M</span>
          <span className="text-body-s text-body">
            전공 캐릭터 14명과 검사 방법을 1분 남짓한 영상에 담았어요.
          </span>
        </span>
      </button>
      <Dialog
        ref={dialogRef}
        titleId="intro-title"
        className="w-240"
        onClose={() => videoRef.current?.pause()}
      >
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 id="intro-title" className="text-title-m text-brand">
              영상으로 만나는 TYPE:M
            </h2>
            <button
              type="button"
              aria-label="닫기"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full p-2 text-body hover:bg-subtle"
            >
              <Icon name="close" />
            </button>
          </div>
          <video
            ref={videoRef}
            src="/intro/typem.mp4"
            poster={POSTER}
            preload="none"
            controls
            playsInline
            className="aspect-video max-h-[70dvh] w-full rounded-md bg-black"
          />
        </div>
      </Dialog>
    </>
  );
}
