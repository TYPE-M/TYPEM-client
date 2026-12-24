import type { ReactNode } from "react";
import { Faq } from "@/components/ui/faq";
import { TypeCards } from "@/features/majors/type-cards";

/** 메인 화면의 공통 틀. 맨 위 카드만 로그인, 검사 시작, 이어하기로 바뀐다. */
export function HomeView({
  card,
  faq = <HomeFaq />,
}: {
  card: ReactNode;
  faq?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-heading-3 sm:text-heading-2">
          나에게 잘 맞는 전공을 찾아보세요
        </h1>
        <p className="text-body-s text-body sm:text-body-l">
          간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다.
        </p>
      </header>
      {card}
      <TypeCards />
      {faq}
    </div>
  );
}

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-heading-3">
        자주 묻는 질문
      </h2>
      <Faq question="TYPE:M은 어떤 서비스인가요?" defaultOpen>
        성향 검사와 전공 탐색을 통해 자신에게 맞는 전공을 알아보고 학습 로드맵을
        살펴볼 수 있는 서비스예요.
      </Faq>
      <Faq question="로그인 없이 검사를 시작할 수 있나요?">
        네, 로그인하지 않아도 검사할 수 있어요. 학교 계정으로 로그인하면 검사
        결과와 로드맵 기록이 저장돼요.
      </Faq>
      <Faq question="검사 뒤에는 무엇을 볼 수 있나요?">
        성향과 전공 추천 결과, 전공 정보와 학습 로드맵을 확인할 수 있어요.
      </Faq>
      <Faq question="검사 방법">
        본인이 평소 선호하는 활동에 가장 가까운 버튼을 눌러주세요.
      </Faq>
      <Faq question="전공 설명">
        각 전공은 개발 실무 중심의 &lsquo;일반 전공&rsquo;과 전문 기술 대회
        중심의 &lsquo;기능반&rsquo;으로 나뉩니다. 성향을 분석한 후 세부 분석을
        통해 본인에게 가장 잘 맞는 전공을 찾아보세요!
      </Faq>
    </section>
  );
}
