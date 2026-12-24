export default function AboutPage() {
  return (
    <section>
      <h1 className="page-title">서비스 소개</h1>
      <p className="page-desc">
        루나 카페 프로젝트에서 배운 React / Next.js 기술을 응용해 제작한 개인 독서 기록장입니다.
      </p>

      <div className="about-box">
        <h2>주요 기능</h2>
        <ul>
          <li>전체 도서 목록 조회, 검색 및 카테고리별 필터링</li>
          <li>동적 라우트(/books/[id])를 활용한 도서 상세 정보 및 한줄평 조회</li>
          <li>찜하기 기능 및 읽고 싶은 책(/reading-list) 위시리스트 관리</li>
          <li>데이터 로딩 상태 및 빈 데이터(검색 결과 없음) 화면 처리</li>
        </ul>

        <h2>루나 카페에서 응용한 부분</h2>
        <ul>
          <li>공통 Header 컴포넌트와 layout.js를 활용한 일관된 페이지 구조</li>
          <li>카드 컴포넌트 재사용 및 props / state 기반 데이터 흐름</li>
          <li>Next.js App Router 기반 다중 페이지 및 동적 라우팅</li>
        </ul>
      </div>
    </section>
  );
}
