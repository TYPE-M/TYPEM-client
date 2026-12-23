"use client";

import { useRef, useState, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function GuideDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showCredits, setShowCredits] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="이용 안내"
        title="이용 안내"
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-full p-2.5 text-body hover:bg-subtle"
      >
        <Icon name="info" />
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="guide-title"
        onClick={(event) => {
          // 안쪽 여백은 아래 div가 채우므로, dialog가 직접 눌리면 바깥을 누른 것이다.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[560px] max-w-[calc(100vw-32px)] rounded-xl border border-white/95 bg-modal text-title shadow-modal backdrop:bg-white/45 backdrop:backdrop-blur-[8px]"
      >
        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <h2 id="guide-title" className="text-heading-2 text-brand">
            이용 안내
          </h2>
          <GuideRow title="검사 방법">
            본인이 평소 선호하는 활동에 가장 가까운 버튼을 눌러주세요.
          </GuideRow>
          <GuideRow title="전공 설명">
            각 전공은 개발 실무 중심의 &lsquo;일반 전공&rsquo;과 전문 기술 대회
            중심의 &lsquo;기능반&rsquo;으로 나뉩니다. 성향을 분석한 후 세부
            분석을 통해 본인에게 가장 잘 맞는 전공을 찾아보세요!
          </GuideRow>
          <GuideRow title="크레딧">
            기획 및 제작: 선가영, 양지우{" "}
            <button
              type="button"
              aria-expanded={showCredits}
              onClick={() => setShowCredits(!showCredits)}
              className="ml-1 text-label-s text-brand"
            >
              [{showCredits ? "닫기" : "더보기"}]
            </button>
          </GuideRow>
          {showCredits && (
            <p className="text-caption-m text-body">
              FrontEnd 9기 김지유 선배님, Backend 9기 김수빈 선배님, DevOps 9기
              박채은 선배님, IOS 9기 김준표 선배님, UI/UX 8기 모태환 선배님,
              게임 개발 9기 박시온 선배님, Flutter/모바일앱개발 9기 류수연
              선배님, AI 8기 배용빈 선배님, IOT 8기 김동현 선배님, 사이버 보안
              8기 서정민 선배님, 모바일로보틱스 8기 이산 선배님, IT네트워크
              시스템 8기 이영서 선배님, 클라우드 컴퓨팅 8기 한승재 선배님 모두
              감사합니다!
            </p>
          )}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className={`self-end ${buttonStyles("secondary", "m")}`}
          >
            닫기
          </button>
        </div>
      </dialog>
    </>
  );
}

function GuideRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <p className="text-body-s text-body">
      <strong className="font-semibold text-title">[{title}]</strong> {children}
    </p>
  );
}
