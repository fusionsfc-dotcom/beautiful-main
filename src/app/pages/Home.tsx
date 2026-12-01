import { Link } from "react-router";
import SEOHead from "../../components/seo/SEOHead";
import WhyBeautifulCarousel from "../../components/home/WhyBeautifulCarousel";
import HandwrittenReviews from "../../components/home/HandwrittenReviews";
import CoreProgramsCarousel from "../../components/home/CoreProgramsCarousel";
import DoctorYoutubeSection from "../../components/home/DoctorYoutubeSection";
import QuickLinkList from "../../components/home/QuickLinkList";
import FacilityNutritionShowcase from "../../components/home/FacilityNutritionShowcase";

// 헤더·햄버거·BottomActionBar는 Root.tsx에서 전역 처리
export default function Home() {
  return (
    <>
      <SEOHead
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "뷰티풀한방병원",
          "alternateName": "Beautiful Korean Medicine Hospital",
          "url": "https://www.btful.co.kr/",
          "publisher": {
            "@id": "https://www.btful.co.kr/#hospital",
          },
        }}
      />

      {/* 페이지 본문 — 하단 여백은 공통 푸터(GlobalFooter)에서 처리 */}
      <div className="bg-[#F8F3EA]">
        <section id="admission" aria-labelledby="home-heading" className="mx-auto max-w-6xl px-5 pt-8 lg:px-8 lg:pt-12">
          <h1 id="home-heading" className="text-2xl font-extrabold leading-tight text-[#2F2A26] sm:text-3xl lg:text-4xl">
            일산 국립암센터 인근 암요양병원
          </h1>
          <p className="mt-3 max-w-2xl break-keep text-sm leading-relaxed text-[#6A5542] sm:text-base">
            뷰티풀한방병원은 경기도 파주시 중앙로 94-9에 있습니다. 일산 국립암센터에서 차량으로 약 15분 거리이며,
            소요 시간은 교통 상황에 따라 달라질 수 있습니다.
          </p>
          <p className="mt-2 max-w-2xl break-keep text-sm leading-relaxed text-[#6A5542] sm:text-base">
            국립암센터 외래 진료를 다니면서 입원을 알아보고 계신가요? 상담하실 때 다음 진료일과 이동 방법을 알려주세요.
            수술 후 입원을 준비하신다면 퇴원 예정일에 맞춰 필요한 서류와 재활 프로그램을 문의하실 수 있습니다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#6A5542]">
            <Link to="/about#location" className="underline underline-offset-4">국립암센터에서 오는 길</Link>
            <Link to="/about#guide" className="underline underline-offset-4">입원 절차와 필요 서류</Link>
            <Link to="/clinics/post-surgery-recovery" className="underline underline-offset-4">수술 후 회복 프로그램</Link>
            <a href="tel:031-945-2000" className="underline underline-offset-4">입원 상담 031-945-2000</a>
          </div>
        </section>

        {/* 1. 왜 뷰티풀이어야 하나요? */}
        <section id="why">
          <WhyBeautifulCarousel />
        </section>

        {/* 2. 자필 후기 */}
        <HandwrittenReviews />

        {/* 3. 핵심 치료 프로그램 */}
        <CoreProgramsCarousel />

        {/* 4. 원장 유튜브 강의 */}
        <DoctorYoutubeSection />

        {/* 5. 시설·환경 / 영양 쇼케이스 */}
        <FacilityNutritionShowcase />

        {/* 6. 빠른 정보 링크 */}
        <QuickLinkList />
      </div>
    </>
  );
}
