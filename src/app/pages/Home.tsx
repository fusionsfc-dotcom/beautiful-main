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
        <section aria-labelledby="home-heading" className="mx-auto max-w-6xl px-5 pt-8 lg:px-8 lg:pt-12">
          <h1 id="home-heading" className="text-2xl font-extrabold leading-tight text-[#2F2A26] sm:text-3xl lg:text-4xl">
            일산 국립암센터 인근 암요양병원
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6A5542] sm:text-base">
            일산에서 암요양병원을 찾고 계신가요? 뷰티풀한방병원은 경기도 파주시 중양로 94-9에 있습니다.
            암 수술 후 회복, 항암·방사선치료 중 관리, 입원과 재활 프로그램을 안내합니다.
          </p>
          <Link to="/about#location" className="mt-3 inline-block text-sm font-semibold text-[#6A5542] underline underline-offset-4">
            병원 위치 확인하기
          </Link>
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
