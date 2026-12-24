import type { Locale } from "@/lib/i18n";

export function FolioContract({ locale }: { locale: Locale }) {
  if (locale === "ko") {
    return (
      <svg className="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF와 이미지 공통 페이지 토큰 정규화 다이어그램">
        <defs>
          <marker id="fc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
          <marker id="fc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
        </defs>
        <rect x="0" y="18" width="148" height="68" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="14" y="42" fontSize="11.5" fontWeight="600" fill="#20242A">PDF 문서</text>
        <text x="14" y="61" fontSize="9.5" fill="#66707B">pdfplumber 텍스트·좌표</text>
        <rect x="0" y="114" width="148" height="68" fill="none" stroke="#20242A" strokeWidth="1"/>
        <text x="14" y="138" fontSize="11.5" fontWeight="600" fill="#20242A">이미지 문서</text>
        <text x="14" y="157" fontSize="9.5" fill="#66707B">EasyOCR 텍스트·bbox</text>

        <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fc-ko-red)"/>
        <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#365D7B" strokeWidth="1.3"/>

        <rect x="212" y="28" width="194" height="144" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
        <rect x="212" y="28" width="194" height="3" fill="#365D7B"/>
        <text x="226" y="54" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#365D7B">공통 입력 형식</text>
        <text x="226" y="78" fontSize="12.5" fontWeight="600" fill="#20242A">공통 페이지 토큰</text>
        <line x1="226" y1="92" x2="392" y2="92" stroke="#C8CED6" strokeWidth="0.8"/>
        <text x="226" y="114" fontSize="10" fontWeight="600" fill="#20242A">page · text · bbox</text>
        <text x="226" y="134" fontSize="9.5" fill="#414A54">파일 형식 차이를 흡수하는 경계</text>
        <line x1="406" y1="100" x2="438" y2="100" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#fc-ko-ink)"/>

        <rect x="442" y="28" width="198" height="144" fill="#20242A"/>
        <text x="456" y="54" fontSize="9" fontWeight="600" letterSpacing="0.4" fill="#7BA3C2">좌표 기반 블록 묶기</text>
        <text x="456" y="78" fontSize="12.5" fontWeight="600" fill="#FFFFFF">_tokens_to_blocks</text>
        <line x1="456" y1="92" x2="626" y2="92" stroke="#37404B" strokeWidth="0.8"/>
        <text x="456" y="114" fontSize="9.8" fill="#CFD6DE">인접 좌표 기반 블록 병합</text>
        <text x="456" y="134" fontSize="9.8" fontWeight="600" fill="#FFFFFF">→ Pydantic 분석 파이프라인</text>
      </svg>
    );
  }

  return (
    <svg className="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF and image unified page token contract diagram">
      <defs>
        <marker id="fc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#20242A"/></marker>
        <marker id="fc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#365D7B"/></marker>
      </defs>
      <rect x="0" y="18" width="148" height="68" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="14" y="42" fontSize="11.5" fontWeight="600" fill="#20242A">PDF Document</text>
      <text x="14" y="61" fontSize="9.5" fill="#66707B">pdfplumber text &amp; coords</text>
      <rect x="0" y="114" width="148" height="68" fill="none" stroke="#20242A" strokeWidth="1"/>
      <text x="14" y="138" fontSize="11.5" fontWeight="600" fill="#20242A">Image Document</text>
      <text x="14" y="157" fontSize="9.5" fill="#66707B">EasyOCR text &amp; bbox</text>

      <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#365D7B" strokeWidth="1.3" markerEnd="url(#fc-en-red)"/>
      <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#365D7B" strokeWidth="1.3"/>

      <rect x="212" y="28" width="194" height="144" fill="#F7F8FA" stroke="#20242A" strokeWidth="1"/>
      <rect x="212" y="28" width="194" height="3" fill="#365D7B"/>
      <text x="226" y="54" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#365D7B">SHARED FORMAT</text>
      <text x="226" y="78" fontSize="12.5" fontWeight="600" fill="#20242A">Common Page Tokens</text>
      <line x1="226" y1="92" x2="392" y2="92" stroke="#C8CED6" strokeWidth="0.8"/>
      <text x="226" y="114" fontSize="10" fontWeight="600" fill="#20242A">page · text · bbox</text>
      <text x="226" y="134" fontSize="9.5" fill="#414A54">One format for all files</text>
      <line x1="406" y1="100" x2="438" y2="100" stroke="#20242A" strokeWidth="1.4" markerEnd="url(#fc-en-ink)"/>

      <rect x="442" y="28" width="198" height="144" fill="#20242A"/>
      <text x="456" y="54" fontSize="8.5" fontWeight="600" letterSpacing="1" fill="#7BA3C2">GROUP BLOCKS</text>
      <text x="456" y="78" fontSize="12.5" fontWeight="600" fill="#FFFFFF">_tokens_to_blocks</text>
      <line x1="456" y1="92" x2="626" y2="92" stroke="#37404B" strokeWidth="0.8"/>
      <text x="456" y="114" fontSize="9.8" fill="#CFD6DE">Merge adjacent bboxes</text>
      <text x="456" y="134" fontSize="9.8" fontWeight="600" fill="#FFFFFF">→ Pydantic analysis flow</text>
    </svg>
  );
}
