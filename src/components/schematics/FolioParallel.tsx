import type { Locale } from "@/lib/i18n";

export function FolioParallel({ locale }: { locale: Locale }) {
  if (locale === "ko") {
    return (
      <svg className="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="순차 핵심 분석 후 3개 작업 스레드 병렬 실행 DAG">
        <defs>
          <marker id="fp-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
          <marker id="fp-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
        </defs>
        <text x="0" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#66707B">1단계 · 순차 실행</text>
        <line x1="0" y1="24" x2="250" y2="24" stroke="#C8CED6" strokeWidth="1"/>
        <text x="314" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#365D7B">2단계 · 3개 스레드 병렬 실행</text>
        <line x1="314" y1="24" x2="684" y2="24" stroke="#365D7B" strokeWidth="1.2"/>
        <text x="748" y="16" fontSize="9.5" fontWeight="600" letterSpacing="0.4" fill="#20242A">3단계 · 통합 응답</text>
        <line x1="748" y1="24" x2="980" y2="24" stroke="#20242A" strokeWidth="1.2"/>

        <rect x="0" y="76" width="112" height="108" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="14" y="104" fontSize="8.5" fontWeight="600" fill="#66707B">입력</text>
        <text x="14" y="128" fontSize="11.5" fontWeight="600" fill="#20242A">구조화</text>
        <text x="14" y="145" fontSize="11.5" fontWeight="600" fill="#20242A">포트폴리오</text>
        <line x1="112" y1="130" x2="136" y2="130" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#fp-ko-ink)"/>

        <rect x="138" y="76" width="112" height="108" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
        <text x="152" y="104" fontSize="8.5" fontWeight="600" fill="#365D7B">핵심</text>
        <text x="152" y="128" fontSize="11.5" fontWeight="600" fill="#20242A">핵심 분석</text>
        <text x="152" y="146" fontSize="9.2" fill="#414A54">기본 진단 요약</text>

        <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-ko-red)"/>
        <line x1="250" y1="130" x2="312" y2="130" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-ko-red)"/>
        <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-ko-red)"/>

        <rect x="314" y="38" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
        <rect x="314" y="38" width="4" height="52" fill="#365D7B"/>
        <text x="330" y="61" fontSize="11.5" fontWeight="600" fill="#20242A">작업 01 · 회사 추천</text>
        <text x="670" y="61" textAnchor="end" fontSize="9.5" fill="#66707B">recommended_companies</text>
        <text x="330" y="78" fontSize="9" fill="#414A54">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="104" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
        <rect x="314" y="104" width="4" height="52" fill="#365D7B"/>
        <text x="330" y="127" fontSize="11.5" fontWeight="600" fill="#20242A">작업 02 · 포트폴리오 리뷰</text>
        <text x="670" y="127" textAnchor="end" fontSize="9.5" fill="#66707B">portfolio_review</text>
        <text x="330" y="144" fontSize="9" fill="#414A54">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="170" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
        <rect x="314" y="170" width="4" height="52" fill="#365D7B"/>
        <text x="330" y="193" fontSize="11.5" fontWeight="600" fill="#20242A">작업 03 · 성장 로드맵</text>
        <text x="670" y="193" textAnchor="end" fontSize="9.5" fill="#66707B">roadmap</text>
        <text x="330" y="210" fontSize="9" fill="#414A54">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#fp-ko-ink)"/>
        <line x1="684" y1="130" x2="746" y2="130" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#fp-ko-ink)"/>
        <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#20242A" strokeWidth="1.3"/>

        <rect x="748" y="68" width="232" height="124" fill="#20242A"/>
        <text x="766" y="94" fontSize="8.8" fontWeight="600" letterSpacing="0.4" fill="#7BA3C2">전체 완료 후 병합</text>
        <text x="766" y="120" fontSize="15" fontWeight="600" fill="#FFFFFF">consulting</text>
        <line x1="766" y1="134" x2="962" y2="134" stroke="#37404B" strokeWidth="0.8"/>
        <text x="766" y="156" fontSize="9.5" fill="#CFD6DE">핵심 분석 + 세부 결과 3건 병합</text>
        <text x="766" y="174" fontSize="9.5" fill="#9AA5B1">단일 API 응답 계약 반환</text>
      </svg>
    );
  }

  return (
    <svg className="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequential core followed by 3 parallel worker threads DAG">
      <defs>
        <marker id="fp-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
        <marker id="fp-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
      </defs>
      <text x="0" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#66707B">STEP 1 · RUN IN ORDER</text>
      <line x1="0" y1="24" x2="250" y2="24" stroke="#C8CED6" strokeWidth="1"/>
      <text x="314" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#365D7B">STEP 2 · RUN 3 TASKS IN PARALLEL</text>
      <line x1="314" y1="24" x2="684" y2="24" stroke="#365D7B" strokeWidth="1.2"/>
      <text x="748" y="16" fontSize="9" fontWeight="600" letterSpacing="1" fill="#20242A">STEP 3 · MERGE RESULTS</text>
      <line x1="748" y1="24" x2="980" y2="24" stroke="#20242A" strokeWidth="1.2"/>

      <rect x="0" y="76" width="112" height="108" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="14" y="104" fontSize="8.5" fontWeight="600" fill="#66707B">INPUT</text>
      <text x="14" y="128" fontSize="11.5" fontWeight="600" fill="#20242A">Structured</text>
      <text x="14" y="145" fontSize="11.5" fontWeight="600" fill="#20242A">Portfolio</text>
      <line x1="112" y1="130" x2="136" y2="130" stroke="#20242A" strokeWidth="1.2" markerEnd="url(#fp-en-ink)"/>

      <rect x="138" y="76" width="112" height="108" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
      <text x="152" y="104" fontSize="8.5" fontWeight="600" fill="#365D7B">CORE</text>
      <text x="152" y="128" fontSize="11.5" fontWeight="600" fill="#20242A">Core Pass</text>
      <text x="152" y="146" fontSize="9.2" fill="#414A54">Core Analysis</text>

      <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-en-red)"/>
      <line x1="250" y1="130" x2="312" y2="130" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-en-red)"/>
      <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fp-en-red)"/>

      <rect x="314" y="38" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
      <rect x="314" y="38" width="4" height="52" fill="#365D7B"/>
      <text x="330" y="61" fontSize="11.5" fontWeight="600" fill="#20242A">Worker 01 · Company Fit</text>
      <text x="670" y="61" textAnchor="end" fontSize="9.5" fill="#66707B">recommended_companies</text>
      <text x="330" y="78" fontSize="9" fill="#414A54">Reads shared blocks + core pass (independent)</text>

      <rect x="314" y="104" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
      <rect x="314" y="104" width="4" height="52" fill="#365D7B"/>
      <text x="330" y="127" fontSize="11.5" fontWeight="600" fill="#20242A">Worker 02 · Portfolio Review</text>
      <text x="670" y="127" textAnchor="end" fontSize="9.5" fill="#66707B">portfolio_review</text>
      <text x="330" y="144" fontSize="9" fill="#414A54">Reads shared blocks + core pass (independent)</text>

      <rect x="314" y="170" width="370" height="52" fill="none" stroke="#20242A" strokeWidth="1"/>
      <rect x="314" y="170" width="4" height="52" fill="#365D7B"/>
      <text x="330" y="193" fontSize="11.5" fontWeight="600" fill="#20242A">Worker 03 · Growth Roadmap</text>
      <text x="670" y="193" textAnchor="end" fontSize="9.5" fill="#66707B">roadmap</text>
      <text x="330" y="210" fontSize="9" fill="#414A54">Reads shared blocks + core pass (independent)</text>

      <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#fp-en-ink)"/>
      <line x1="684" y1="130" x2="746" y2="130" stroke="#20242A" strokeWidth="1.3" markerEnd="url(#fp-en-ink)"/>
      <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#20242A" strokeWidth="1.3"/>

      <rect x="748" y="68" width="232" height="124" fill="#20242A"/>
      <text x="766" y="94" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#7BA3C2">WAIT FOR ALL 3</text>
      <text x="766" y="120" fontSize="15" fontWeight="600" fill="#FFFFFF">consulting</text>
      <line x1="766" y1="134" x2="962" y2="134" stroke="#37404B" strokeWidth="0.8"/>
      <text x="766" y="156" fontSize="9.5" fill="#CFD6DE">Merges core + 3 detail outputs</text>
      <text x="766" y="174" fontSize="9.5" fill="#9AA5B1">Single Pydantic response</text>
    </svg>
  );
}
