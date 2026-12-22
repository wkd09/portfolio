/* Swiss Editorial Portfolio — Single source driving KO and EN entry points with hash routing. */
(() => {
  const lang = document.body.dataset.lang === 'en' ? 'en' : 'ko';
  const en = lang === 'en';
  const page = en ? 'en.html' : 'generated-page.html';
  const projectOrder = ['gotion', 'folio', 'chigo'];

  /* ==================== INLINE TECHNICAL SVG SCHEMATICS (UNIQUE MARKER IDS) ==================== */
  const svgs = {
    ko: {
      gotionContext: `<svg class="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent 문맥 조립 전후 비교 다이어그램">
        <defs>
          <marker id="gc-ko-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#7C7972"/></marker>
          <marker id="gc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="18" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#7C7972">개선 전 — 최근 8턴 단순 절단</text>
        <line x1="0" y1="26" x2="640" y2="26" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="0" y="42" width="160" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="12" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">세션 대화 이력</text>
        <text x="12" y="76" font-size="9" fill="#7C7972">전체 발화 + 도구 결과</text>
        <line x1="160" y1="64" x2="196" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-ko-gray)"/>
        <rect x="200" y="42" width="212" height="44" fill="#ECEAE3" stroke="#B5B1A8" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="212" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">최근 8개 단순 절단</text>
        <text x="212" y="76" font-size="9" fill="#7C7972">퀴즈 result 필드 누락 · 문항 유실</text>
        <line x1="412" y1="64" x2="448" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-ko-gray)"/>
        <rect x="452" y="42" width="188" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="464" y="61" font-size="10.5" font-weight="600" fill="#7C7972">기준 충족 8 / 15</text>
        <text x="464" y="76" font-size="9" fill="#7C7972">53.3% · 입력 17,577 tok</text>

        <text x="0" y="132" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#C83E2B">개선 후 — 문맥 관리 (3단계 예산 조립)</text>
        <line x1="0" y1="140" x2="640" y2="140" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="158" width="194" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="0" y="158" width="194" height="3" fill="#C83E2B"/>
        <text x="14" y="182" font-size="9" font-weight="600" letter-spacing="0.4" fill="#C83E2B">01 / 발화 선별</text>
        <text x="14" y="202" font-size="12" font-weight="600" fill="#111110">현재 질문 + 세션 이력</text>
        <line x1="14" y1="214" x2="180" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="236" font-size="10" fill="#3A3936">— 최신 발화 우선 확보</text>
        <text x="14" y="258" font-size="10" fill="#3A3936">— 동일 세션 최대 200건 후보</text>
        <text x="14" y="280" font-size="10" fill="#3A3936">— 질문 단어 · 대화·퀴즈 참조</text>
        <text x="24" y="296" font-size="10" fill="#3A3936">규칙으로 관련 발화 선별</text>
        <line x1="14" y1="322" x2="180" y2="322" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="344" font-size="9.5" font-weight="600" fill="#111110">→ 퀴즈 result 필드 복구</text>
        <line x1="194" y1="261" x2="220" y2="261" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gc-ko-red)"/>

        <rect x="224" y="158" width="196" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="224" y="158" width="196" height="3" fill="#111110"/>
        <text x="238" y="182" font-size="9" font-weight="600" letter-spacing="0.4" fill="#7C7972">02 / 예산 분리</text>
        <text x="238" y="202" font-size="12" font-weight="600" fill="#111110">정보 유형별 예산 분리</text>
        <line x1="238" y1="214" x2="406" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="238" y="228" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="228" x2="238" y2="274" stroke="#C83E2B" stroke-width="2.5"/>
        <text x="248" y="247" font-size="10" font-weight="600" fill="#111110">대화 이력 · 2,000 tok</text>
        <text x="248" y="263" font-size="9.2" fill="#4A4A46">사용자 조건 · 퀴즈 문항 보존</text>
        <rect x="238" y="284" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="284" x2="238" y2="330" stroke="#111110" stroke-width="2.5"/>
        <text x="248" y="303" font-size="10" font-weight="600" fill="#111110">도구 결과 · 1,600 tok</text>
        <text x="248" y="319" font-size="9.2" fill="#4A4A46">장문 검색 결과 핵심 압축</text>
        <line x1="420" y1="261" x2="446" y2="261" stroke="#111110" stroke-width="1.4" marker-end="url(#gc-ko-ink)"/>

        <rect x="450" y="158" width="190" height="206" fill="#141413"/>
        <text x="464" y="182" font-size="9" font-weight="600" letter-spacing="0.4" fill="#E25845">03 / 문맥 공유</text>
        <text x="464" y="202" font-size="12" font-weight="600" fill="#F4F3EE">판단·답변 일관성</text>
        <line x1="464" y1="214" x2="626" y2="214" stroke="#2E2D2A" stroke-width="0.8"/>
        <rect x="464" y="230" width="162" height="36" fill="none" stroke="#57554E" stroke-width="1"/>
        <text x="545" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">계획 수립 (Planner)</text>
        <rect x="464" y="276" width="162" height="36" fill="#C83E2B"/>
        <text x="545" y="298" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">답변 생성 (Answer)</text>
        <text x="464" y="340" font-size="10.5" font-weight="600" fill="#F4F3EE">충족 13 / 15 (86.7%)</text>
        <text x="464" y="355" font-size="9" fill="#C5C2B8">입력 토큰 -45.7% 절감</text>
      </svg>`,

      gotionRouting: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="도구 라우팅 및 2단계 실행 전 검증 흐름도">
        <defs>
          <marker id="gr-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gr-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#7C7972">1단계 · 허용 도구 제한</text>
        <line x1="0" y1="24" x2="310" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="334" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#C83E2B">2단계 · 계획 및 실행 전 2중 검증</text>
        <line x1="334" y1="24" x2="736" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="760" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#111110">3단계 · 검증 후 실행</text>
        <line x1="760" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="44" width="90" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="12" y="68" font-size="8.5" font-weight="600" fill="#7C7972">01</text>
        <text x="12" y="90" font-size="12" font-weight="600" fill="#111110">Route</text>
        <text x="12" y="114" font-size="9.5" fill="#4A4A46">요청 의도</text>
        <text x="12" y="129" font-size="9.5" fill="#4A4A46">분류</text>
        <line x1="90" y1="118" x2="108" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-ko-ink)"/>

        <rect x="110" y="44" width="94" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="122" y="68" font-size="8.5" font-weight="600" fill="#7C7972">02</text>
        <text x="122" y="90" font-size="12" font-weight="600" fill="#111110">Policy</text>
        <text x="122" y="114" font-size="9.5" fill="#4A4A46">허용 도구</text>
        <text x="122" y="129" font-size="9.5" fill="#4A4A46">범위 결정</text>
        <line x1="204" y1="118" x2="220" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-ko-ink)"/>

        <rect x="222" y="44" width="88" height="148" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="234" y="68" font-size="8.5" font-weight="600" fill="#7C7972">03</text>
        <text x="234" y="90" font-size="11.5" font-weight="600" fill="#111110">Registry</text>
        <text x="234" y="114" font-size="9.5" fill="#4A4A46">선별된</text>
        <text x="234" y="129" font-size="9.5" fill="#4A4A46">스키마만</text>
        <text x="234" y="144" font-size="9.5" fill="#4A4A46">노출</text>
        <line x1="310" y1="118" x2="332" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="334" y="44" width="118" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="346" y="68" font-size="8.5" font-weight="600" fill="#7C7972">04</text>
        <text x="346" y="90" font-size="12" font-weight="600" fill="#111110">Planner</text>
        <text x="346" y="114" font-size="9.5" fill="#4A4A46">허용 도구와</text>
        <text x="346" y="129" font-size="9.5" fill="#4A4A46">조립 문맥으로</text>
        <text x="346" y="144" font-size="9.5" fill="#4A4A46">실행 순서 생성</text>
        <line x1="452" y1="118" x2="472" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="474" y="44" width="124" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="474" y="44" width="124" height="3" fill="#C83E2B"/>
        <text x="486" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">05 · 코드 검사</text>
        <text x="486" y="90" font-size="12" font-weight="600" fill="#111110">Validator</text>
        <text x="486" y="114" font-size="9.5" fill="#3A3936">허용 목록</text>
        <text x="486" y="129" font-size="9.5" fill="#3A3936">필수 인자</text>
        <text x="486" y="144" font-size="9.5" fill="#3A3936">단계 참조 검사</text>
        <line x1="598" y1="118" x2="616" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-ko-red)"/>

        <rect x="618" y="44" width="118" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="618" y="44" width="118" height="3" fill="#C83E2B"/>
        <text x="630" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">06 · 의도 검토</text>
        <text x="630" y="90" font-size="12" font-weight="600" fill="#111110">Critic</text>
        <text x="630" y="114" font-size="9.5" fill="#3A3936">현재 의도와</text>
        <text x="630" y="129" font-size="9.5" fill="#3A3936">도구 순서의</text>
        <text x="630" y="144" font-size="9.5" fill="#3A3936">정합성 검토</text>
        <line x1="736" y1="118" x2="758" y2="118" stroke="#111110" stroke-width="1.4" marker-end="url(#gr-ko-ink)"/>

        <rect x="760" y="44" width="220" height="148" fill="#141413"/>
        <text x="776" y="68" font-size="8.5" font-weight="600" fill="#E25845">07 · 검증 통과 실행</text>
        <text x="776" y="92" font-size="13" font-weight="600" fill="#F4F3EE">Executor → Result Validator</text>
        <line x1="776" y1="106" x2="964" y2="106" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="776" y="128" font-size="10" fill="#C5C2B8">• 검증 통과 계획만 실제 도구 호출</text>
        <text x="776" y="148" font-size="10" fill="#C5C2B8">• 실행 결과 확인 후 최종 응답 반환</text>

        <line x1="474" y1="214" x2="736" y2="214" stroke="#C83E2B" stroke-width="0.9"/>
        <text x="605" y="232" text-anchor="middle" font-size="9.5" font-weight="600" fill="#C83E2B">검증 게이트 미통과 시 도구 실행 차단</text>
      </svg>`,

      folioContract: `<svg class="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF와 이미지 공통 페이지 토큰 정규화 다이어그램">
        <defs>
          <marker id="fc-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="fc-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="18" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="42" font-size="11.5" font-weight="600" fill="#111110">PDF 문서</text>
        <text x="14" y="61" font-size="9.5" fill="#7C7972">pdfplumber 텍스트·좌표</text>
        <rect x="0" y="114" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="138" font-size="11.5" font-weight="600" fill="#111110">이미지 문서</text>
        <text x="14" y="157" font-size="9.5" fill="#7C7972">EasyOCR 텍스트·bbox</text>

        <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fc-ko-red)"/>
        <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#C83E2B" stroke-width="1.3"/>

        <rect x="212" y="28" width="194" height="144" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="212" y="28" width="194" height="3" fill="#C83E2B"/>
        <text x="226" y="54" font-size="9" font-weight="600" letter-spacing="0.4" fill="#C83E2B">공통 입력 형식</text>
        <text x="226" y="78" font-size="12.5" font-weight="600" fill="#111110">공통 페이지 토큰</text>
        <line x1="226" y1="92" x2="392" y2="92" stroke="#B5B1A8" stroke-width="0.8"/>
        <text x="226" y="114" font-size="10" font-weight="600" fill="#111110">page · text · bbox</text>
        <text x="226" y="134" font-size="9.5" fill="#4A4A46">파일 형식 차이를 흡수하는 경계</text>
        <line x1="406" y1="100" x2="438" y2="100" stroke="#111110" stroke-width="1.4" marker-end="url(#fc-ko-ink)"/>

        <rect x="442" y="28" width="198" height="144" fill="#141413"/>
        <text x="456" y="54" font-size="9" font-weight="600" letter-spacing="0.4" fill="#E25845">좌표 기반 블록 묶기</text>
        <text x="456" y="78" font-size="12.5" font-weight="600" fill="#F4F3EE">_tokens_to_blocks</text>
        <line x1="456" y1="92" x2="626" y2="92" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="456" y="114" font-size="9.8" fill="#C5C2B8">인접 좌표 기반 블록 병합</text>
        <text x="456" y="134" font-size="9.8" font-weight="600" fill="#F4F3EE">→ Pydantic 분석 파이프라인</text>
      </svg>`,

      folioParallel: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="순차 핵심 분석 후 3개 작업 스레드 병렬 실행 DAG">
        <defs>
          <marker id="fp-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
          <marker id="fp-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
        </defs>
        <text x="0" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#7C7972">1단계 · 순차 실행</text>
        <line x1="0" y1="24" x2="250" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="314" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#C83E2B">2단계 · 3개 스레드 병렬 실행</text>
        <line x1="314" y1="24" x2="684" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="748" y="16" font-size="9.5" font-weight="600" letter-spacing="0.4" fill="#111110">3단계 · 통합 응답</text>
        <line x1="748" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="76" width="112" height="108" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="104" font-size="8.5" font-weight="600" fill="#7C7972">입력</text>
        <text x="14" y="128" font-size="11.5" font-weight="600" fill="#111110">구조화</text>
        <text x="14" y="145" font-size="11.5" font-weight="600" fill="#111110">포트폴리오</text>
        <line x1="112" y1="130" x2="136" y2="130" stroke="#111110" stroke-width="1.2" marker-end="url(#fp-ko-ink)"/>

        <rect x="138" y="76" width="112" height="108" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="152" y="104" font-size="8.5" font-weight="600" fill="#C83E2B">핵심</text>
        <text x="152" y="128" font-size="11.5" font-weight="600" fill="#111110">핵심 분석</text>
        <text x="152" y="146" font-size="9.2" fill="#4A4A46">기본 진단 요약</text>

        <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>
        <line x1="250" y1="130" x2="312" y2="130" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>
        <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-ko-red)"/>

        <rect x="314" y="38" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="38" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="61" font-size="11.5" font-weight="600" fill="#111110">작업 01 · 회사 추천</text>
        <text x="670" y="61" text-anchor="end" font-size="9.5" fill="#7C7972">recommended_companies</text>
        <text x="330" y="78" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="104" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="104" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="127" font-size="11.5" font-weight="600" fill="#111110">작업 02 · 포트폴리오 리뷰</text>
        <text x="670" y="127" text-anchor="end" font-size="9.5" fill="#7C7972">portfolio_review</text>
        <text x="330" y="144" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <rect x="314" y="170" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="170" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="193" font-size="11.5" font-weight="600" fill="#111110">작업 03 · 성장 로드맵</text>
        <text x="670" y="193" text-anchor="end" font-size="9.5" fill="#7C7972">roadmap</text>
        <text x="330" y="210" font-size="9" fill="#4A4A46">공통 구조 + 핵심 분석 참조 (독립 실행)</text>

        <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-ko-ink)"/>
        <line x1="684" y1="130" x2="746" y2="130" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-ko-ink)"/>
        <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#111110" stroke-width="1.3"/>

        <rect x="748" y="68" width="232" height="124" fill="#141413"/>
        <text x="766" y="94" font-size="8.8" font-weight="600" letter-spacing="0.4" fill="#E25845">전체 완료 후 병합</text>
        <text x="766" y="120" font-size="15" font-weight="600" fill="#F4F3EE">consulting</text>
        <line x1="766" y1="134" x2="962" y2="134" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="766" y="156" font-size="9.5" fill="#C5C2B8">핵심 분석 + 세부 결과 3건 병합</text>
        <text x="766" y="174" font-size="9.5" fill="#827F77">단일 API 응답 계약 반환</text>
      </svg>`,

      chigoSignal: `<svg class="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go 음성 전사, 조건부 재인식 및 사용자 확인 경계 다이어그램">
        <defs>
          <marker id="cs-ko-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="cs-ko-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="16" width="186" height="106" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="38" font-size="9" font-weight="600" letter-spacing="0.4" fill="#7C7972">01 / 전처리</text>
        <text x="14" y="60" font-size="12" font-weight="600" fill="#111110">Silero VAD + Mel</text>
        <text x="14" y="82" font-size="9.5" fill="#4A4A46">음성 구간 탐지 후</text>
        <text x="14" y="98" font-size="9.5" fill="#4A4A46">Whisper Mel 특징 추출</text>
        <line x1="186" y1="69" x2="222" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-ko-ink)"/>

        <rect x="226" y="16" width="194" height="106" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="226" y="16" width="194" height="3" fill="#C83E2B"/>
        <text x="240" y="38" font-size="9" font-weight="600" letter-spacing="0.4" fill="#C83E2B">02 / 1차 전사</text>
        <text x="240" y="60" font-size="12" font-weight="600" fill="#111110">Encoder → Decoder</text>
        <text x="240" y="82" font-size="9.5" fill="#3A3936">음향 표현 인코딩 후</text>
        <text x="240" y="98" font-size="9.5" fill="#3A3936">1차 한국어 전사 생성</text>
        <line x1="420" y1="69" x2="456" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-ko-ink)"/>

        <rect x="460" y="16" width="180" height="106" fill="none" stroke="#111110" stroke-width="1.2"/>
        <text x="474" y="38" font-size="9" font-weight="600" letter-spacing="0.4" fill="#7C7972">확인</text>
        <text x="474" y="60" font-size="12" font-weight="600" fill="#111110">명령·인자 검출?</text>
        <line x1="474" y1="74" x2="626" y2="74" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="474" y="96" font-size="9.5" fill="#4A4A46">미검출 시 조건부 재인식</text>

        <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#C83E2B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cs-ko-red)"/>
        <text x="540" y="156" text-anchor="end" font-size="9" font-weight="600" fill="#C83E2B">미검출 시 1회 분기</text>

        <rect x="0" y="150" width="420" height="72" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="0" y="150" width="4" height="72" fill="#C83E2B"/>
        <text x="16" y="172" font-size="9" font-weight="600" letter-spacing="0.3" fill="#C83E2B">조건부 재인식 — 한국어 숫자 문맥 힌트</text>
        <text x="16" y="192" font-size="10.5" font-weight="600" fill="#111110">동일 요청 내 Encoder 출력 재사용 → Decoder만 재실행</text>
        <text x="16" y="209" font-size="9.2" fill="#4A4A46">중복 인코딩을 제거해 정확도 유지 + CPU 꼬리 지연(p95) 35.1% 단축</text>

        <line x1="320" y1="222" x2="320" y2="258" stroke="#111110" stroke-width="1.4" marker-end="url(#cs-ko-ink)"/>

        <rect x="0" y="262" width="640" height="98" fill="#141413"/>
        <text x="18" y="286" font-size="9" font-weight="600" letter-spacing="0.4" fill="#E25845">03 / 안전 경계 — 사용자 확인 단계</text>
        <line x1="18" y1="296" x2="622" y2="296" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="18" y="320" font-size="10.8" font-weight="600" fill="#F4F3EE">허용 명령·인자 검증 + 보정 이력 보존</text>
        <text x="18" y="338" font-size="9.2" fill="#C5C2B8">발음 보정 시 원문 텍스트와 보정 방법 함께 기록</text>
        <line x1="316" y1="306" x2="316" y2="346" stroke="#2E2D2A" stroke-width="1"/>
        <text x="336" y="320" font-size="10.8" font-weight="600" fill="#E25845">타수 후보 반환 → 사용자 확인 단계</text>
        <text x="336" y="338" font-size="9.2" fill="#C5C2B8">실제 경기 점수 확정은 앱의 별도 단계로 분리</text>
      </svg>`
    },
    en: {
      gotionContext: `<svg class="schematic" viewBox="0 0 640 385" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gotion Agent before and after context assembly diagram">
        <defs>
          <marker id="gc-en-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#7C7972"/></marker>
          <marker id="gc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="18" font-size="9.5" font-weight="600" letter-spacing="1" fill="#7C7972">BEFORE — LAST 8 MESSAGES ONLY</text>
        <line x1="0" y1="26" x2="640" y2="26" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="0" y="42" width="160" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="12" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">Chat History</text>
        <text x="12" y="76" font-size="9" fill="#7C7972">All messages + tool results</text>
        <line x1="160" y1="64" x2="196" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-en-gray)"/>
        <rect x="200" y="42" width="212" height="44" fill="#ECEAE3" stroke="#B5B1A8" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="212" y="61" font-size="10.5" font-weight="600" fill="#4A4A46">Cut to Last 8 × 1,000 Chars</text>
        <text x="212" y="76" font-size="9" fill="#7C7972">Drops quiz result · loses rules</text>
        <line x1="412" y1="64" x2="448" y2="64" stroke="#7C7972" stroke-width="1" marker-end="url(#gc-en-gray)"/>
        <rect x="452" y="42" width="188" height="44" fill="none" stroke="#B5B1A8" stroke-width="1"/>
        <text x="464" y="61" font-size="10.5" font-weight="600" fill="#7C7972">Pass 8 / 15</text>
        <text x="464" y="76" font-size="9" fill="#7C7972">53.3% · 17,577 input tok</text>

        <text x="0" y="132" font-size="9.5" font-weight="600" letter-spacing="1" fill="#C83E2B">AFTER — CONTEXT MANAGER (3-STEP CONTEXT BUILDER)</text>
        <line x1="0" y1="140" x2="640" y2="140" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="158" width="194" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="0" y="158" width="194" height="3" fill="#C83E2B"/>
        <text x="14" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#C83E2B">01 / PICK MESSAGES</text>
        <text x="14" y="202" font-size="12" font-weight="600" fill="#111110">Question + History</text>
        <line x1="14" y1="214" x2="180" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="236" font-size="10" fill="#3A3936">— Keep latest turns first</text>
        <text x="14" y="258" font-size="10" fill="#3A3936">— Scan up to 200 messages</text>
        <text x="14" y="280" font-size="10" fill="#3A3936">— Match keywords, chat &amp; quiz</text>
        <text x="24" y="296" font-size="10" fill="#3A3936">references with simple rules</text>
        <line x1="14" y1="322" x2="180" y2="322" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="14" y="344" font-size="9.5" font-weight="600" fill="#111110">→ Quiz result kept</text>
        <line x1="194" y1="261" x2="220" y2="261" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gc-en-red)"/>

        <rect x="224" y="158" width="196" height="206" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="224" y="158" width="196" height="3" fill="#111110"/>
        <text x="238" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#7C7972">02 / SPLIT LIMITS</text>
        <text x="238" y="202" font-size="12" font-weight="600" fill="#111110">Separate Token Limits</text>
        <line x1="238" y1="214" x2="406" y2="214" stroke="#D6D3CB" stroke-width="0.8"/>
        <rect x="238" y="228" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="228" x2="238" y2="274" stroke="#C83E2B" stroke-width="2.5"/>
        <text x="248" y="247" font-size="10" font-weight="600" fill="#111110">Chat History · 2,000 tok</text>
        <text x="248" y="263" font-size="9.2" fill="#4A4A46">Keep user rules &amp; quizzes</text>
        <rect x="238" y="284" width="168" height="46" fill="#ECEAE3"/>
        <line x1="238" y1="284" x2="238" y2="330" stroke="#111110" stroke-width="2.5"/>
        <text x="248" y="303" font-size="10" font-weight="600" fill="#111110">Tool Output · 1,600 tok</text>
        <text x="248" y="319" font-size="9.2" fill="#4A4A46">Shorten long search results</text>
        <line x1="420" y1="261" x2="446" y2="261" stroke="#111110" stroke-width="1.4" marker-end="url(#gc-en-ink)"/>

        <rect x="450" y="158" width="190" height="206" fill="#141413"/>
        <text x="464" y="182" font-size="9" font-weight="600" letter-spacing="1" fill="#E25845">03 / SHARED CONTEXT</text>
        <text x="464" y="202" font-size="12" font-weight="600" fill="#F4F3EE">Same View for Both</text>
        <line x1="464" y1="214" x2="626" y2="214" stroke="#2E2D2A" stroke-width="0.8"/>
        <rect x="464" y="230" width="162" height="36" fill="none" stroke="#57554E" stroke-width="1"/>
        <text x="545" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Planner</text>
        <rect x="464" y="276" width="162" height="36" fill="#C83E2B"/>
        <text x="545" y="298" text-anchor="middle" font-size="10.5" font-weight="600" fill="#F4F3EE">Answer Tool</text>
        <text x="464" y="340" font-size="10.5" font-weight="600" fill="#F4F3EE">Pass 13 / 15 (86.7%)</text>
        <text x="464" y="355" font-size="9" fill="#C5C2B8">Input tokens -45.7%</text>
      </svg>`,

      gotionRouting: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tool routing and dual pre-execution verification gate">
        <defs>
          <marker id="gr-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="gr-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#7C7972">STEP 1 · LIMIT TOOLS FIRST</text>
        <line x1="0" y1="24" x2="310" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="334" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#C83E2B">STEP 2 · PLAN &amp; 2-STEP CHECK</text>
        <line x1="334" y1="24" x2="736" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="760" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#111110">STEP 3 · RUN TOOLS</text>
        <line x1="760" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="44" width="90" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="12" y="68" font-size="8.5" font-weight="600" fill="#7C7972">01</text>
        <text x="12" y="90" font-size="12" font-weight="600" fill="#111110">Route</text>
        <text x="12" y="114" font-size="9.5" fill="#4A4A46">Classify</text>
        <text x="12" y="129" font-size="9.5" fill="#4A4A46">intent</text>
        <line x1="90" y1="118" x2="108" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-en-ink)"/>

        <rect x="110" y="44" width="94" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="122" y="68" font-size="8.5" font-weight="600" fill="#7C7972">02</text>
        <text x="122" y="90" font-size="12" font-weight="600" fill="#111110">Policy</text>
        <text x="122" y="114" font-size="9.5" fill="#4A4A46">Allowed</text>
        <text x="122" y="129" font-size="9.5" fill="#4A4A46">tool scope</text>
        <line x1="204" y1="118" x2="220" y2="118" stroke="#111110" stroke-width="1.2" marker-end="url(#gr-en-ink)"/>

        <rect x="222" y="44" width="88" height="148" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="234" y="68" font-size="8.5" font-weight="600" fill="#7C7972">03</text>
        <text x="234" y="90" font-size="11.5" font-weight="600" fill="#111110">Registry</text>
        <text x="234" y="114" font-size="9.5" fill="#4A4A46">Expose</text>
        <text x="234" y="129" font-size="9.5" fill="#4A4A46">filtered</text>
        <text x="234" y="144" font-size="9.5" fill="#4A4A46">schemas</text>
        <line x1="310" y1="118" x2="332" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="334" y="44" width="118" height="148" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="346" y="68" font-size="8.5" font-weight="600" fill="#7C7972">04</text>
        <text x="346" y="90" font-size="12" font-weight="600" fill="#111110">Planner</text>
        <text x="346" y="114" font-size="9.5" fill="#4A4A46">Build plan</text>
        <text x="346" y="129" font-size="9.5" fill="#4A4A46">with filtered</text>
        <text x="346" y="144" font-size="9.5" fill="#4A4A46">tools + ctx</text>
        <line x1="452" y1="118" x2="472" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="474" y="44" width="124" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="474" y="44" width="124" height="3" fill="#C83E2B"/>
        <text x="486" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">05 · CODE</text>
        <text x="486" y="90" font-size="12" font-weight="600" fill="#111110">Validator</text>
        <text x="486" y="114" font-size="9.5" fill="#3A3936">Allow-list</text>
        <text x="486" y="129" font-size="9.5" fill="#3A3936">Required args</text>
        <text x="486" y="144" font-size="9.5" fill="#3A3936">Step references</text>
        <line x1="598" y1="118" x2="616" y2="118" stroke="#C83E2B" stroke-width="1.4" marker-end="url(#gr-en-red)"/>

        <rect x="618" y="44" width="118" height="148" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="618" y="44" width="118" height="3" fill="#C83E2B"/>
        <text x="630" y="68" font-size="8.5" font-weight="600" fill="#C83E2B">06 · INTENT</text>
        <text x="630" y="90" font-size="12" font-weight="600" fill="#111110">Critic</text>
        <text x="630" y="114" font-size="9.5" fill="#3A3936">Verify intent</text>
        <text x="630" y="129" font-size="9.5" fill="#3A3936">&amp; tool order</text>
        <text x="630" y="144" font-size="9.5" fill="#3A3936">alignment</text>
        <line x1="736" y1="118" x2="758" y2="118" stroke="#111110" stroke-width="1.4" marker-end="url(#gr-en-ink)"/>

        <rect x="760" y="44" width="220" height="148" fill="#141413"/>
        <text x="776" y="68" font-size="8.5" font-weight="600" fill="#E25845">07 · VERIFIED RUN</text>
        <text x="776" y="92" font-size="13" font-weight="600" fill="#F4F3EE">Executor → Result Validator</text>
        <line x1="776" y1="106" x2="964" y2="106" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="776" y="128" font-size="10" fill="#C5C2B8">• Invoke tools only after both pass</text>
        <text x="776" y="148" font-size="10" fill="#C5C2B8">• Validate output before replying</text>

        <line x1="474" y1="214" x2="736" y2="214" stroke="#C83E2B" stroke-width="0.9"/>
        <text x="605" y="232" text-anchor="middle" font-size="9.5" font-weight="600" fill="#C83E2B">Blocks tool execution if either gate fails</text>
      </svg>`,

      folioContract: `<svg class="schematic" viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PDF and image unified page token contract diagram">
        <defs>
          <marker id="fc-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="fc-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="18" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="42" font-size="11.5" font-weight="600" fill="#111110">PDF Document</text>
        <text x="14" y="61" font-size="9.5" fill="#7C7972">pdfplumber text &amp; coords</text>
        <rect x="0" y="114" width="148" height="68" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="138" font-size="11.5" font-weight="600" fill="#111110">Image Document</text>
        <text x="14" y="157" font-size="9.5" fill="#7C7972">EasyOCR text &amp; bbox</text>

        <path d="M 148 52 L 178 52 L 178 100 L 208 100" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fc-en-red)"/>
        <path d="M 148 148 L 178 148 L 178 100" fill="none" stroke="#C83E2B" stroke-width="1.3"/>

        <rect x="212" y="28" width="194" height="144" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="212" y="28" width="194" height="3" fill="#C83E2B"/>
        <text x="226" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">SHARED FORMAT</text>
        <text x="226" y="78" font-size="12.5" font-weight="600" fill="#111110">Common Page Tokens</text>
        <line x1="226" y1="92" x2="392" y2="92" stroke="#B5B1A8" stroke-width="0.8"/>
        <text x="226" y="114" font-size="10" font-weight="600" fill="#111110">page · text · bbox</text>
        <text x="226" y="134" font-size="9.5" fill="#4A4A46">One format for all files</text>
        <line x1="406" y1="100" x2="438" y2="100" stroke="#111110" stroke-width="1.4" marker-end="url(#fc-en-ink)"/>

        <rect x="442" y="28" width="198" height="144" fill="#141413"/>
        <text x="456" y="54" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">GROUP BLOCKS</text>
        <text x="456" y="78" font-size="12.5" font-weight="600" fill="#F4F3EE">_tokens_to_blocks</text>
        <line x1="456" y1="92" x2="626" y2="92" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="456" y="114" font-size="9.8" fill="#C5C2B8">Merge adjacent bboxes</text>
        <text x="456" y="134" font-size="9.8" font-weight="600" fill="#F4F3EE">→ Pydantic analysis flow</text>
      </svg>`,

      folioParallel: `<svg class="schematic" viewBox="0 0 980 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequential core followed by 3 parallel worker threads DAG">
        <defs>
          <marker id="fp-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
          <marker id="fp-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
        </defs>
        <text x="0" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#7C7972">STEP 1 · RUN IN ORDER</text>
        <line x1="0" y1="24" x2="250" y2="24" stroke="#B5B1A8" stroke-width="1"/>
        <text x="314" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#C83E2B">STEP 2 · RUN 3 TASKS IN PARALLEL</text>
        <line x1="314" y1="24" x2="684" y2="24" stroke="#C83E2B" stroke-width="1.2"/>
        <text x="748" y="16" font-size="9" font-weight="600" letter-spacing="1" fill="#111110">STEP 3 · MERGE RESULTS</text>
        <line x1="748" y1="24" x2="980" y2="24" stroke="#111110" stroke-width="1.2"/>

        <rect x="0" y="76" width="112" height="108" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="104" font-size="8.5" font-weight="600" fill="#7C7972">INPUT</text>
        <text x="14" y="128" font-size="11.5" font-weight="600" fill="#111110">Structured</text>
        <text x="14" y="145" font-size="11.5" font-weight="600" fill="#111110">Portfolio</text>
        <line x1="112" y1="130" x2="136" y2="130" stroke="#111110" stroke-width="1.2" marker-end="url(#fp-en-ink)"/>

        <rect x="138" y="76" width="112" height="108" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <text x="152" y="104" font-size="8.5" font-weight="600" fill="#C83E2B">CORE</text>
        <text x="152" y="128" font-size="11.5" font-weight="600" fill="#111110">Core Pass</text>
        <text x="152" y="146" font-size="9.2" fill="#4A4A46">Core Analysis</text>

        <path d="M 250 130 L 284 130 L 284 64 L 312 64" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>
        <line x1="250" y1="130" x2="312" y2="130" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>
        <path d="M 250 130 L 284 130 L 284 196 L 312 196" fill="none" stroke="#C83E2B" stroke-width="1.3" marker-end="url(#fp-en-red)"/>

        <rect x="314" y="38" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="38" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="61" font-size="11.5" font-weight="600" fill="#111110">Worker 01 · Company Fit</text>
        <text x="670" y="61" text-anchor="end" font-size="9.5" fill="#7C7972">recommended_companies</text>
        <text x="330" y="78" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <rect x="314" y="104" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="104" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="127" font-size="11.5" font-weight="600" fill="#111110">Worker 02 · Portfolio Review</text>
        <text x="670" y="127" text-anchor="end" font-size="9.5" fill="#7C7972">portfolio_review</text>
        <text x="330" y="144" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <rect x="314" y="170" width="370" height="52" fill="none" stroke="#111110" stroke-width="1"/>
        <rect x="314" y="170" width="4" height="52" fill="#C83E2B"/>
        <text x="330" y="193" font-size="11.5" font-weight="600" fill="#111110">Worker 03 · Growth Roadmap</text>
        <text x="670" y="193" text-anchor="end" font-size="9.5" fill="#7C7972">roadmap</text>
        <text x="330" y="210" font-size="9" fill="#4A4A46">Reads shared blocks + core pass (independent)</text>

        <path d="M 684 64 L 716 64 L 716 130 L 746 130" fill="none" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-en-ink)"/>
        <line x1="684" y1="130" x2="746" y2="130" stroke="#111110" stroke-width="1.3" marker-end="url(#fp-en-ink)"/>
        <path d="M 684 196 L 716 196 L 716 130" fill="none" stroke="#111110" stroke-width="1.3"/>

        <rect x="748" y="68" width="232" height="124" fill="#141413"/>
        <text x="766" y="94" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">WAIT FOR ALL 3</text>
        <text x="766" y="120" font-size="15" font-weight="600" fill="#F4F3EE">consulting</text>
        <line x1="766" y1="134" x2="962" y2="134" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="766" y="156" font-size="9.5" fill="#C5C2B8">Merges core + 3 detail outputs</text>
        <text x="766" y="174" font-size="9.5" fill="#827F77">Single Pydantic response</text>
      </svg>`,

      chigoSignal: `<svg class="schematic" viewBox="0 0 640 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="chi-go VAD, Whisper, conditional retry, and confirmation boundary diagram">
        <defs>
          <marker id="cs-en-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111110"/></marker>
          <marker id="cs-en-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#C83E2B"/></marker>
        </defs>
        <rect x="0" y="16" width="186" height="106" fill="none" stroke="#111110" stroke-width="1"/>
        <text x="14" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">01 / PREPROCESS</text>
        <text x="14" y="60" font-size="12" font-weight="600" fill="#111110">Silero VAD + Mel</text>
        <text x="14" y="82" font-size="9.5" fill="#4A4A46">Strip silence frames</text>
        <text x="14" y="98" font-size="9.5" fill="#4A4A46">Extract Mel features</text>
        <line x1="186" y1="69" x2="222" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-en-ink)"/>

        <rect x="226" y="16" width="194" height="106" fill="#ECEAE3" stroke="#111110" stroke-width="1"/>
        <rect x="226" y="16" width="194" height="3" fill="#C83E2B"/>
        <text x="240" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#C83E2B">02 / FIRST PASS</text>
        <text x="240" y="60" font-size="12" font-weight="600" fill="#111110">Encoder → Decoder</text>
        <text x="240" y="82" font-size="9.5" fill="#3A3936">Encode acoustics</text>
        <text x="240" y="98" font-size="9.5" fill="#3A3936">Generate pass-1 transcript</text>
        <line x1="420" y1="69" x2="456" y2="69" stroke="#111110" stroke-width="1.3" marker-end="url(#cs-en-ink)"/>

        <rect x="460" y="16" width="180" height="106" fill="none" stroke="#111110" stroke-width="1.2"/>
        <text x="474" y="38" font-size="8.5" font-weight="600" letter-spacing="1" fill="#7C7972">CHECK</text>
        <text x="474" y="60" font-size="12" font-weight="600" fill="#111110">Command Match?</text>
        <line x1="474" y1="74" x2="626" y2="74" stroke="#D6D3CB" stroke-width="0.8"/>
        <text x="474" y="96" font-size="9.5" fill="#4A4A46">Retry once only on miss</text>

        <path d="M 550 122 L 550 182 L 424 182" fill="none" stroke="#C83E2B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cs-en-red)"/>
        <text x="540" y="156" text-anchor="end" font-size="9" font-weight="600" fill="#C83E2B">Branch once on miss</text>

        <rect x="0" y="150" width="420" height="72" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
        <rect x="0" y="150" width="4" height="72" fill="#C83E2B"/>
        <text x="16" y="172" font-size="8.8" font-weight="600" letter-spacing="1" fill="#C83E2B">CONDITIONAL RETRY — KOREAN NUMERAL PROMPT</text>
        <text x="16" y="192" font-size="10.5" font-weight="600" fill="#111110">Reuse in-request Encoder output → Re-run Decoder only</text>
        <text x="16" y="209" font-size="9.2" fill="#4A4A46">Skips duplicate encoding: 31/37 intact · CPU p95 -35.1%</text>

        <line x1="320" y1="222" x2="320" y2="258" stroke="#111110" stroke-width="1.4" marker-end="url(#cs-en-ink)"/>

        <rect x="0" y="262" width="640" height="98" fill="#141413"/>
        <text x="18" y="286" font-size="8.5" font-weight="600" letter-spacing="1" fill="#E25845">03 / SAFETY STEP — USER CONFIRMATION</text>
        <line x1="18" y1="296" x2="622" y2="296" stroke="#2E2D2A" stroke-width="0.8"/>
        <text x="18" y="320" font-size="10.8" font-weight="600" fill="#F4F3EE">Validate allowed commands + keep audit trail</text>
        <text x="18" y="338" font-size="9.2" fill="#C5C2B8">Preserve raw transcript &amp; pronunciation correction log</text>
        <line x1="316" y1="306" x2="316" y2="346" stroke="#2E2D2A" stroke-width="1"/>
        <text x="336" y="320" font-size="10.8" font-weight="600" fill="#E25845">Return candidate → User confirms</text>
        <text x="336" y="338" font-size="9.2" fill="#C5C2B8">Final scorecard commit stays in the app layer</text>
      </svg>`
    }
  };

  /* ==================== CONTENT STORE (KO & EN) ==================== */
  const content = {
    ko: {
      brand: 'PORTFOLIO 2026',
      nav: { index: '목록', stack: '기술 스택', contact: '연락처' },
      back: '← 목록으로',
      pagerPrev: '이전 프로젝트',
      pagerNext: '다음 프로젝트',
      pagerIndex: '전체 목록',
      footerLeft: '장준민 · AI 엔지니어링 포트폴리오 (2026)',
      footerRight: 'AI 시스템 · 에이전트 · 음성',
      metaDescription: '장준민의 AI 엔지니어링 포트폴리오. Gotion Agent 문맥 제어, Folio 문서 정규화·병렬 파이프라인, chi-go 음성 추론 최적화 사례를 담았습니다.',
      docTitleHome: '장준민 — AI 엔지니어링 포트폴리오',
      cover: {
        reg: '주요 엔지니어링 사례 · 01—03',
        wordmark: 'portfolio',
        statement: '문제를 정확히 정의하고, 안정적으로 운영되며<br>성능과 신뢰를 검증할 수 있는 실전형 AI 시스템을 만듭니다.',
        authorName: '장준민',
        authorEn: 'AI 엔지니어 · 백엔드 & 모델 추론',
        contacts: [
          { label: 'wkdwnsals0413@gmail.com', href: 'mailto:wkdwnsals0413@gmail.com', ext: false },
          { label: 'github.com/wkd09', href: 'https://github.com/wkd09', ext: true },
          { label: 'linkedin.com/in/junmin09', href: 'https://www.linkedin.com/in/junmin09/', ext: true }
        ]
      },
      index: {
        topLeft: '02 / 프로젝트 목록', topCenter: '장준민', topRight: '전체 요약',
        title: '프로젝트 목록',
        intro: '문제를 가설과 지표로 나눠 검증하고, 실험으로 근거가 확인된 구조만 서비스에 남깁니다.<br>세 프로젝트 모두 <strong>입력 정규화 · 추론 효율 · 실행 전 검증</strong>이라는 같은 기준으로 설계했습니다.',
        cta: '자세히 보기 ↗',
        stackStrip: 'Python · FastAPI · Pydantic · LangGraph · Whisper · CTranslate2 · PostgreSQL / pgvector'
      },
      colophon: {
        topLeft: '03 / 원칙 · 스택 · 연락처', topCenter: '장준민', topRight: '기술 및 근거',
        kicker: '엔지니어링 원칙',
        heading: '측정할 수 있는<br>AI 시스템을 만듭니다.',
        lead: '모델 호출 자체보다 입력 정리, 문맥 제어, 실행 전 검사, 속도 측정처럼 시스템이 흔들리기 쉬운 경계에 집중합니다.',
        principles: [
          ['01 — 한 가지 변수만 바꿔 비교하기', '문맥 선택(Gotion)과 Encoder 캐시(chi-go) 모두 변수를 하나로 고정해 정확도·토큰·지연의 변화를 수치로 확인했습니다. 표본과 실행 조건의 한계도 결과와 함께 적습니다.'],
          ['02 — 입력과 출력을 명확한 형식으로 나누기', 'PDF/이미지 공통 토큰(Folio), 허용 도구 필터링(Gotion), 확인 후보 반환(chi-go)처럼 오류가 다음 단계로 번지지 않도록 책임을 분명한 형식으로 나눕니다.'],
          ['03 — 실패한 실험과 기각 이유 남기기', 'Whisper 구조 축소처럼 정확도가 무너지는 최적화는 서비스에 넣지 않습니다. 실패한 실험과 기각 이유를 남겨 이후 판단이 흔들리지 않게 합니다.']
        ],
        stackTitle: '기술 스택',
        stack: [
          ['언어', 'Python'],
          ['백엔드', 'FastAPI · Pydantic'],
          ['LLM / 에이전트', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
          ['모델 서빙 · 음성', 'vLLM · SGLang · TensorRT-LLM · Whisper · CTranslate2'],
          ['데이터베이스', 'PostgreSQL · pgvector · Neo4j'],
          ['인프라 / 도구', 'Docker · GitHub · Weights & Biases']
        ],
        linksTitle: '연락처 및 근거 자료',
        links: [
          ['이메일', 'wkdwnsals0413@gmail.com ↗', 'mailto:wkdwnsals0413@gmail.com', false],
          ['GitHub', 'github.com/wkd09 ↗', 'https://github.com/wkd09', true],
          ['LinkedIn', 'linkedin.com/in/junmin09 ↗', 'https://www.linkedin.com/in/junmin09/', true],
          ['Gotion Agent 평가 요약', 'evidence/gotion-context-eval.html ↗', './evidence/gotion-context-eval.html', false],
          ['Folio 저장소', 'github.com/Folio-Ai-project/Folio ↗', 'https://github.com/Folio-Ai-project/Folio', true]
        ]
      },
      projects: {
        gotion: {
          num: '01', cat: '에이전트 · 문맥 제어', name: 'Gotion Agent',
          meta: '팀 프로젝트 · 에이전트 & 문맥', tocMeta: '문맥 제어 · 검증 · 평가',
          desc: '긴 대화에서 이전 퀴즈와 사용자 조건이 빠지던 문제를 질문 기반 문맥 선별, 토큰 예산 분리, 실행 전 2단계 검증으로 해결했습니다.',
          metricVal: '8/15 → 13/15',
          metricSub: '답변 충족 +33.4%p<br>입력 토큰 -45.7% · 비용 -31.8%',
          tabs: [
            { id: 'overview', label: '01 문맥 관리' },
            { id: 'routing', label: '02 실행 전 검증' },
            { id: 'evaluation', label: '03 평가 결과' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['01 / Gotion Agent', '긴 대화 문맥 설계', '에이전트 · 문맥 제어'],
              kicker: '01 — 문맥 관리',
              title: 'Gotion Agent',
              hed: '최근 8턴만 남기다 끊기던 퀴즈 문맥을 질문 기반 예산 분리로 복구했습니다',
              specs: [['유형', '팀 프로젝트'], ['기술', 'Python · LangGraph']],
              narratives: [
                ['문제 상황', '자연어 요청을 노트 검색·답변, 퀴즈, 메모리 기능에 연결하는 Agent에서 이전 퀴즈의 2번 문제를 물으면 문항을 답변에 쓰지 못했습니다. 기존 서버는 최근 메시지 8개만 각 1,000자로 잘라 보냈고, 문제·보기가 담긴 <code>result</code> 필드를 전달하지 않았기 때문입니다.'],
                ['왜 대화 창만 늘리지 않았나', '단순히 대화 창을 늘리면 긴 검색 결과가 사용자 조건을 밀어내고 토큰 비용이 커집니다. 임베딩 검색 지연과 별도 인프라를 추가하기 전에, <strong>현재 질문 기준으로 최대 200건 후보에서 관련 발화를 고르고</strong> <strong>대화(2,000 tok)와 도구 결과(1,600 tok) 예산을 분리</strong>해 빠지는 원인을 코드 규칙으로 직접 막았습니다.']
              ],
              ledger: [
                ['후보 대화 수', '동일 세션 최대 200건'],
                ['토큰 예산 분리', '대화 2,000 · 도구 1,600 tok']
              ],
              roleLabel: '담당 범위',
              roleText: 'Agent 파이프라인, 요청별 도구 노출 제어, 문맥 관리자(발화 선별 · 예산 분리 · 검색 결과 압축) 구현. 전체 노트·퀴즈 서비스는 팀 결과물입니다.',
              figTitle: '개선 전·후 비교 — 문맥 조립 파이프라인',
              figLabel: '그림 01.1',
              svg: svgs.ko.gotionContext,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · 누락 복구', title: '퀴즈 result 필드 복구', body: '기존 최근 8턴 절단에서 빠지던 문제·보기 데이터를 현재 질문 참조 규칙으로 다시 선택합니다.' },
                { accent: false, kicker: '02 · 예산 분리', title: '검색 결과 압축 분리', body: '긴 검색 결과가 대화 이력을 밀어내지 않도록 도구 결과 예산을 1,600 tok으로 따로 제한했습니다.' },
                { accent: false, kicker: '03 · 문맥 일치', title: '계획·답변 단계 공유', body: '계획 수립과 최종 답변이 같은 조립 문맥을 읽어 단계 간 내용이 어긋나는 문제를 줄였습니다.' }
              ],
              footnote: '비용 계측은 모델이 반환한 입력·출력·캐시 토큰을 기준으로 산정했습니다.',
              footnoteLink: { label: '평가 기록 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'routing', dark: false, layout: 'stacked',
              folio: ['01 / Gotion Agent', '도구 선택 및 실행 전 검증', '실행 안전성'],
              kicker: '01 — 실행 전 검증',
              title: '도구 선택과<br>계획 검증을 분리했습니다',
              files: 'agent/core/graph.py · validator.py · critic.py',
              topCols: [
                ['01 · 왜 후보 도구를 먼저 좁혔는가', '노트 검색과 퀴즈 생성처럼 용도가 다른 도구를 매번 전부 넘기면 계획 단계에서 도구의 용도와 실행 순서를 동시에 고민해야 합니다. 요청 의도 분류와 허용 도구 범위 결정을 앞단(<code>Route → Policy</code>)으로 분리해 불필요한 도구 정보를 줄였습니다.'],
                ['02 · 2단계 실행 전 검증', 'LLM이 만든 계획은 바로 실행하지 않습니다. 비용이 들지 않는 코드(<strong>Validator</strong>)로 허용 목록·필수 인자·단계 참조를 먼저 검사하고, 형식은 맞지만 의도에 어긋나는 호출 순서는 <strong>Critic</strong>이 한 번 더 걸러낸 뒤에만 실행 단계로 넘깁니다.']
              ],
              figTitle: '전체 흐름 — 요청 → 허용 도구 필터링 → 2단계 검증 → 실행',
              figLabel: '그림 01.2',
              svg: svgs.ko.gotionRouting,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: 'agent/core/graph.py', title: '상태 그래프 · 도구 노출 제어', body: '요청 의도와 정책 결과에 따라 현재 요청에서 허용된 도구 정보만 계획 단계에 전달합니다.' },
                { accent: true, kicker: 'agents/validator.py', title: '코드 규칙으로 즉시 검사', body: '허용 도구 목록 일치 여부, 필수 인자 누락, 이전 단계 출력 참조 오류를 실행 전 코드로 차단합니다.' },
                { accent: true, kicker: 'agents/critic.py', title: '의도 · 순서 맞는지 재확인', body: '형식은 맞더라도 현재 사용자 의도에 어긋나는 도구 호출 순서를 실행 전 한 번 더 거릅니다.' }
              ],
              footnote: '도구 선택·검증 단계는 코드 구현으로 확인된 구조이며, 별도 분류 정확도 지표는 이번 측정 범위에 포함하지 않았습니다.',
              footnoteLink: { label: '관련 기록 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['01 / Gotion Agent', '정량 평가 · 긴 대화 15건', '벤치마크'],
              kicker: '01 — 평가 결과',
              title: 'Gotion 평가',
              hed: '답변 충족률은 86.7%로 끌어올리고, 입력 토큰은 45.7% 줄였습니다',
              heroStat: {
                label: '답변 기준 충족',
                num: '8 → 13',
                unit: '/ 15건 (+33.4%p)',
                subs: [
                  ['-45.7%', '입력 토큰 (17.5k → 9.5k)'],
                  ['-31.8%', '답변 호출 추정 비용']
                ]
              },
              narratives: [
                ['통제 조건', '규칙 기반 Planner·Critic·Executor와 답변 모델(<code>gpt-4o-mini-2024-07-18</code>, temperature 0)을 고정하고, <strong>답변 도구에 넘기는 대화 문맥만 교체</strong>해 문맥 변경 효과를 따로 비교했습니다.'],
                ['트레이드오프와 다음 검증', '중앙값(p50) 지연은 <code>-371 ms</code> 줄었으나 꼬리(p95) 지연은 <code>+88 ms</code> 늘었습니다. 단일 15건 실행의 한계를 감안해, 사례 확대·반복 실행과 <code>2,000 / 1,600</code> 예산 비율 비교를 다음 검증 과제로 정리했습니다.']
              ],
              ledger: [
                ['평가 모델', 'gpt-4o-mini-2024-07-18'],
                ['실행 조건', 'temperature 0 · 단일 실행'],
                ['비교 커밋', 'be5324d → c1eb066']
              ],
              figTitle: '개선 전 vs 개선 후 — 정량 지표 비교',
              figLabel: '그림 01.3',
              bars: [
                { label: '최종 답변 기준 충족률 (사례별 필수 사실·형식 검토)', delta: '+33.4%p (8/15 → 13/15)', before: ['개선 전', 53.3, '53.3%'], after: ['개선 후', 86.7, '86.7%'] },
                { label: '모델 보고 입력 토큰 합계', delta: '-45.7% (-8,026 tok)', before: ['개선 전', 100, '17,577'], after: ['개선 후', 54.3, '9,551'] },
                { label: '응답 지연시간 중앙값 (p50)', delta: '-371 ms (-23.2%)', before: ['개선 전', 100, '1,596 ms'], after: ['개선 후', 76.8, '1,225 ms'] }
              ],
              tables: [
                {
                  headers: ['지표', '개선 전', '개선 후', '변화'],
                  rows: [
                    { cls: 'emph', cells: [['최종 답변 기준 충족', ''], ['8 / 15', 'num'], ['13 / 15', 'num acc'], ['+5건', 'num acc']] },
                    { cls: '', cells: [['입력 토큰 합계', ''], ['17,577', 'num'], ['9,551', 'num'], ['-45.7%', 'num']] },
                    { cls: '', cells: [['입력 + 출력 토큰 합계', ''], ['20,469', 'num'], ['12,453', 'num'], ['-39.2%', 'num']] },
                    { cls: '', cells: [['답변 호출 추정 비용', ''], ['$0.003921', 'num'], ['$0.002675', 'num'], ['-31.8%', 'num']] },
                    { cls: '', cells: [['지연시간 p50 / p95', ''], ['1,596 / 7,683 ms', 'num'], ['1,225 / 7,771 ms', 'num'], ['-371 / +88 ms', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: '남은 실패 01', title: '언어 지시 불일치', body: '영어 답변을 요청한 긴 대화 사례에서 문맥은 복구됐으나 최종 응답을 한국어로 생성한 실패 1건이 남았습니다.' },
                { accent: false, kicker: '남은 실패 02', title: '반복 문맥에서의 장황한 답변', body: '정보가 적은 반복 대화가 포함된 사례에서 불필요하게 긴 답변을 출력해 형식 기준을 벗어나며 p95에 영향을 줬습니다.' }
              ],
              footnote: '고정 15건 전후 각 1회 실행(기준 <code>be5324d</code> → 개선 <code>c1eb066</code>). 실제 DB 검색·LLM Planner는 제외했습니다. 비용은 답변 호출 추정치이며 운영 성능·재현성은 별도 검증이 필요합니다.',
              footnoteLink: { label: '원본 요약 ↗', href: './evidence/gotion-context-eval.html', ext: false }
            }
          ]
        },

        folio: {
          num: '02', cat: '문서 AI · 백엔드', name: 'Folio',
          meta: '팀 프로젝트 · 문서 AI', tocMeta: '공통 형식 · 병렬 처리',
          desc: 'PDF(pdfplumber)와 이미지(EasyOCR)의 서로 다른 추출 결과를 하나의 좌표 토큰 형식으로 통합하고, 독립적인 3가지 세부 분석을 병렬 실행으로 분리했습니다.',
          metricVal: '단일 토큰 형식',
          metricSub: 'PDF·이미지 공통 블록 변환<br>세부 분석 3종 병렬 취합',
          tabs: [
            { id: 'overview', label: '01 문서 형식 통합' },
            { id: 'parallel', label: '02 병렬 실행' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['02 / Folio', 'PDF·이미지 입력 정리', '문서 AI'],
              kicker: '02 — 문서 형식 통합',
              title: 'Folio',
              hed: 'PDF와 이미지의 다른 추출 결과를 하나의 좌표 토큰 형식으로 통합했습니다',
              specs: [['유형', '팀 프로젝트'], ['기술', 'FastAPI · Pydantic · pdfplumber · EasyOCR']],
              narratives: [
                ['문제 상황', '포트폴리오 문서를 분석할 때 PDF는 <code>pdfplumber</code>, 이미지는 <code>EasyOCR</code>로 텍스트를 추출합니다. 두 도구의 출력 구조가 달라 그대로 넘기면 레이아웃 묶기와 분석 프롬프트마다 파일 형식별 분기가 퍼집니다.'],
                ['왜 공통 형식으로 묶었나', '입력 경계에서 두 결과를 <strong>페이지 번호 + 텍스트 + bbox 좌표</strong>의 공통 토큰 목록으로 정리했습니다. 덕분에 <code>_tokens_to_blocks</code>와 뒤쪽 분석 코드는 어떤 도구로 뽑았는지 몰라도 되고, Pydantic 응답 모델까지 일관된 형식으로 이어집니다.']
              ],
              ledger: [
                ['PDF 추출', 'pdfplumber (텍스트·좌표)'],
                ['이미지 OCR', 'EasyOCR (텍스트·bbox)'],
                ['응답 검증', 'Pydantic 구조화 응답']
              ],
              roleLabel: '담당 범위',
              roleText: 'AI 서버 / 백엔드 문서 입력 정리, 분석 프롬프트, Pydantic 응답 스키마 및 API 연동 담당.',
              figTitle: '입력 정리 — 여러 파일 형식 → 페이지 토큰 → 레이아웃 블록',
              figLabel: '그림 02.1',
              svg: svgs.ko.folioContract,
              rawCodes: [
                ['입력 예시 — 가상 페이지 토큰', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
                ['출력 예시 — 블록 변환 결과', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
              ],
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · 형식 분리', title: '추출 도구 차이 격리', body: 'PDF와 이미지의 차이를 입력 단계에서 흡수해 뒤쪽 분석 프롬프트는 한 가지 형식만 읽습니다.' },
                { accent: false, kicker: '02 · 좌표 묶기', title: '좌표 기반 블록 병합', body: '<code>_tokens_to_blocks</code>가 가까운 <code>bbox</code> 토큰을 문맥 단위의 레이아웃 블록으로 묶습니다.' },
                { accent: false, kicker: '03 · 출력 검사', title: 'Pydantic 형식 보장', body: 'LLM 응답을 Pydantic 모델로 검사해 API 사용자가 항상 같은 키 구조를 받도록 제한합니다.' }
              ],
              footnote: '공개 함수 <code>_tokens_to_blocks</code>의 좌표 묶기 동작을 가상 토큰으로 확인했습니다. OCR 정확도와 LLM 사실성은 별도 검증 대상입니다.',
              footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
            },
            {
              id: 'parallel', dark: false, layout: 'stacked',
              folio: ['02 / Folio', '의존성 기준 병렬 파이프라인', '병렬 분기 · 취합'],
              kicker: '02 — 병렬 실행',
              title: '핵심 분석은 순차로,<br>세부 분석은 병렬로 분리했습니다',
              files: 'ai_server/engines/pipeline.py',
              topCols: [
                ['01 · 왜 일부만 병렬로 실행했나', '<strong>회사 추천 · 포트폴리오 리뷰 · 성장 로드맵</strong>은 모두 정리된 포트폴리오와 핵심 분석 결과를 읽지만, 서로의 결과는 필요로 하지 않습니다. 핵심 분석까지만 순서대로 실행하고 독립적인 3개 작업만 <code>ThreadPoolExecutor(max_workers=3)</code>로 동시에 돌려 불필요한 복잡도 없이 대기 시간을 줄였습니다.'],
                ['02 · 현재 한계와 다음 과제', '초기 버전에서는 일관된 <code>consulting</code> 응답 형식을 우선해 세 작업이 모두 끝날 때까지 기다립니다(All-Wait Join). 따라서 전체 시간은 가장 느린 작업에 좌우되며, 일부 실패 허용과 같은 조건 순차 실행 대비 속도 비교가 다음 과제입니다.']
              ],
              figTitle: '실행 흐름 — 순차 핵심 분석 → 3개 병렬 작업 → 통합 결과',
              figLabel: '그림 02.2',
              svg: svgs.ko.folioParallel,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '결과 키 01', title: 'recommended_companies', body: '정리된 포트폴리오와 핵심 분석 요약을 바탕으로 어울리는 기업 후보를 별도 스레드에서 생성합니다.' },
                { accent: true, kicker: '결과 키 02', title: 'portfolio_review', body: '같은 핵심 분석 결과를 읽어 항목별 강점과 보완할 점을 동시에 작성합니다.' },
                { accent: false, kicker: '결과 키 03 · 한계', title: 'roadmap · 전체 대기 취합', body: '성장 로드맵까지 3건이 모두 끝나면 <code>consulting</code>으로 합칩니다. 일부 성공만 먼저 반환하는 처리는 다음 과제입니다.' }
              ],
              footnote: '공개 코드 구현에서 확인한 실행 구조입니다. 같은 조건의 순차 실행 대비 지연 단축 폭은 원본 로그가 없어 별도로 적지 않습니다.',
              footnoteLink: { label: 'Folio 저장소 ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
            }
          ]
        },

        chigo: {
          num: '03', cat: '음성 AI · 추론 최적화', name: 'chi-go',
          meta: '팀 프로젝트 · 음성 AI', tocMeta: '음성 파이프라인 · CPU 벤치마크',
          desc: '짧은 한국어 골프 음성 명령의 오인식을 막기 위해 조건부 재인식과 사용자 확인 단계를 설계하고, 요청 내 Encoder 캐시와 구조 축소 실험을 측정했습니다.',
          metricVal: 'p95 -35.1%',
          metricSub: '정확도 31/37 유지 (CPU INT8)<br>구조 축소 3종 실험 후 기각',
          tabs: [
            { id: 'overview', label: '01 음성 파이프라인' },
            { id: 'evaluation', label: '02 CPU 벤치마크' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['03 / chi-go', '한국어 음성 명령 · 안전 경계', '음성 AI'],
              kicker: '03 — 음성 파이프라인',
              title: 'chi-go',
              hed: '짧은 골프 발화의 오인식을 막기 위해 조건부 재인식과 확인 단계를 설계했습니다',
              pullQuote: { main: '“2타” <span class="pq-arrow">→</span> “있다”', sub: '짧은 한국어 발화 오인식이 그대로 저장되면 경기 기록이 잘못 남습니다.' },
              narratives: [
                ['왜 거르고, 한 번만 재시도하고, 확인받나', '야외 무음과 잡음이 Whisper로 그대로 들어가면 없는 말을 만들어내거나 느려지므로 <code>Silero VAD</code>로 실제 말소리만 넘깁니다. 숫자 힌트를 모든 발화에 강제로 넣으면 정상 발화까지 왜곡되고 느려지기 때문에 <strong>명령을 못 찾았을 때만 1회 재인식</strong>하고, 발음 보정 기록과 함께 <strong>사용자 확인 후보</strong>만 돌려줘 자동 오기입을 막았습니다.']
              ],
              ledger: [
                ['음성 구간 탐지', 'Silero VAD + Mel 특징'],
                ['재인식 조건', '미검출 시 숫자 힌트 1회'],
                ['보정 기록', '원문 + 발음 보정 방법 기록']
              ],
              roleLabel: '담당 범위',
              roleText: 'FastAPI 음성 명령 API, Whisper 변환 파이프라인, 점수 명령 해석 · 조건부 재인식, CPU 추론 속도 측정 구현.',
              figTitle: '처리 흐름 — 구간 탐지 → Whisper → 조건부 재인식 → 사용자 확인',
              figLabel: '그림 03.1',
              svg: svgs.ko.chigoSignal,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: '01 · 소리 거르기', title: '실제 말소리 구간만 전달', body: 'Silero VAD로 무음을 잘라내고 Whisper 입력용 Mel 소리 특징을 만듭니다.' },
                { accent: true, kicker: '02 · 조건부 재시도', title: '필요할 때만 1회 재인식', body: '명령을 못 찾았을 때만 한국어 숫자 힌트를 붙여 다시 인식하고, Encoder 결과를 재사용해 지연을 줄입니다.' },
                { accent: false, kicker: '03 · 사용자 확인', title: '오인식 기록 오염 차단', body: '허용 명령과 인자를 검사한 뒤에도 바로 저장하지 않고 확인 후보만 돌려줘 최종 확정은 사용자가 결정합니다.' }
              ],
              footnote: '음성 API는 확인 후보를 돌려주는 역할까지만 담당하며, 경기 점수 확정은 앱의 별도 확인 단계에서 처리합니다.',
              footnoteLink: { label: '최적화 실험 보기 →', href: '#project-chigo/evaluation', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['03 / chi-go', 'Whisper Encoder 캐시 및 구조 축소 실험', 'CPU 벤치마크'],
              kicker: '03 — 추론 벤치마크',
              title: 'chi-go',
              hed: '요청 내 Encoder 캐시로 정확도 손실 없이 CPU p95 지연을 35.1% 단축했습니다',
              heroStat: {
                label: 'CPU 꼬리 지연시간 (p95)',
                num: '-35.1%',
                unit: '4,069 → 2,640 ms',
                subs: [
                  ['31 / 37', '명령·인자 일치 유지'],
                  ['3종 기각', 'FFN · 채널 · 블록 축소']
                ]
              },
              narratives: [
                ['채택 — 요청 내 Encoder 재사용', '재인식은 Decoder 힌트만 달라질 뿐 Mel 소리 입력이 똑같습니다. 모델과 Mel이 같을 때만 같은 요청 안의 Encoder 출력을 재사용해 <strong>정확도 31/37을 지키며 p95를 1,429 ms 단축</strong>했습니다.'],
                ['기각 — 5초 축소와 모델 구조 축소', '5초 입력 축소는 명령 일치가 <code>28/37</code>로 떨어졌고, 재학습 없는 FFN·채널·블록 축소는 <code>11/37</code>, <code>0/37</code>로 무너져 모두 기각했습니다. 인접 시간 특징 평균(<code>1,500→750</code>)만 다음 검증 후보로 남겼습니다.']
              ],
              figTitle: '실험 A — CPU 명령 API (CTranslate2 INT8 · 로컬 요청 111건)',
              figLabel: '그림 03.2',
              bars: [
                { label: '꼬리 지연시간 (p95) — 정확도 31/37 유지하며 1,429 ms 단축', delta: '-35.1%', before: ['30초 기준선', 100, '4,069 ms'], after: ['+ Encoder 캐시', 64.9, '2,640 ms'] }
              ],
              tables: [
                {
                  headers: ['실험 조건', '명령 일치', '중앙값(p50)', '꼬리(p95)', '판단'],
                  rows: [
                    { cls: '', cells: [['30초 기준선', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['기준선', 'num']] },
                    { cls: 'emph', cells: [['30초 + 요청 내 Encoder 캐시', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['채택', 'num acc']] },
                    { cls: 'dim', cells: [['5초 입력 + 미검출 시 30초 재인식', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['정확도 하락', 'num']] }
                  ]
                },
                {
                  captionTitle: '실험 B — Whisper small 구조 축소 (PyTorch FP32 · 재학습 없음)',
                  captionFig: 'Encoder만 측정',
                  headers: ['실험 조건', 'Encoder p50', '명령 일치', '판단'],
                  rows: [
                    { cls: '', cells: [['원본 구조', ''], ['530.1 ms', 'num'], ['27 / 37', 'num'], ['기준선', 'num']] },
                    { cls: 'emph', cells: [['인접 시간 특징 평균 · 1,500 → 750', ''], ['282.1 ms', 'num acc'], ['29 / 37', 'num acc'], ['후속 후보', 'num acc']] },
                    { cls: 'dim', cells: [['FFN 폭 축소 · 3,072 → 2,048', ''], ['439.8 ms', 'num'], ['11 / 37', 'num'], ['기각', 'num']] },
                    { cls: 'dim', cells: [['채널 512 / 블록 8개 · 각각 축소', ''], ['351.6 / 358.4 ms', 'num'], ['각 0 / 37', 'num'], ['기각', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: '서비스 채택', title: '요청 내 Encoder 캐시 (p95 -35.1%)', body: '모델·Mel이 같을 때 소리 특징만 재사용해 정확도 31/37을 그대로 지키며 꼬리 지연을 1,429 ms 줄였습니다.' },
                { accent: false, kicker: '다음 후보', title: '시간축 인접 특징 평균 (1,500 → 750)', body: '재학습 없이 Encoder p50을 530.1 → 282.1 ms로 줄이며 29/37을 유지해 다음 검증 후보로 남겼습니다.' }
              ],
              footnote: '실험 A: 합성 명령 37개×3회(로컬 FastAPI 111건). 실험 B: 명령 일치 37건, 지연 6발화×3회(같은 Decoder). 두 비교는 실행 환경과 범위가 다르며 실제 화자·야외 소음 검증이 추가로 필요합니다.'
            }
          ]
        }
      }
    },

    en: {
      brand: 'PORTFOLIO 2026',
      nav: { index: 'Projects', stack: 'Stack', contact: 'Contact' },
      back: '← Projects',
      pagerPrev: 'Previous project',
      pagerNext: 'Next project',
      pagerIndex: 'All projects',
      footerLeft: 'Junmin Jang · AI Engineering Portfolio (2026)',
      footerRight: 'AI SYSTEMS · AGENT · SPEECH',
      metaDescription: 'Junmin Jang’s AI engineering portfolio: Gotion Agent context control, Folio document parsing & parallel pipeline, and chi-go speech speed optimization.',
      docTitleHome: 'Junmin Jang — AI Engineering Portfolio',
      cover: {
        reg: 'Selected Engineering Case Studies · 01—03',
        wordmark: 'portfolio',
        statement: 'I define problems clearly and build practical AI systems that run reliably, with performance and trust I can measure and verify.',
        authorName: 'Junmin Jang',
        authorEn: 'AI Engineer · Backend & Inference',
        contacts: [
          { label: 'wkdwnsals0413@gmail.com', href: 'mailto:wkdwnsals0413@gmail.com', ext: false },
          { label: 'github.com/wkd09', href: 'https://github.com/wkd09', ext: true },
          { label: 'linkedin.com/in/junmin09', href: 'https://www.linkedin.com/in/junmin09/', ext: true }
        ]
      },
      index: {
        topLeft: '02 / Projects', topCenter: 'Junmin Jang', topRight: 'Overview',
        title: 'Projects',
        intro: 'I turn problems into clear tests and keep only the designs that prove their value in numbers.<br>All three projects focus on the same three things: <strong>clean inputs · faster inference · checks before execution</strong>.',
        cta: 'Read case study ↗',
        stackStrip: 'Python · FastAPI · Pydantic · LangGraph · Whisper · CTranslate2 · PostgreSQL / pgvector'
      },
      colophon: {
        topLeft: '03 / Principles & Stack', topCenter: 'Junmin Jang / 장준민', topRight: 'Stack & Links',
        kicker: 'Engineering Principles',
        heading: 'Building AI systems<br>you can measure.',
        lead: 'I focus less on the model call itself and more on the parts that usually break: clean inputs, context selection, checks before tools run, and speed measurement.',
        principles: [
          ['01 — Change One Thing at a Time', 'In both Gotion context selection and chi-go Encoder caching, I changed only one part at a time so I could measure accuracy, tokens, and speed fairly—and I always note sample limits.'],
          ['02 — Clear Input & Output Rules', 'Shared page tokens (Folio), allowed-tool lists (Gotion), and confirmation candidates (chi-go) keep errors inside one step instead of spreading to the next.'],
          ['03 — Write Down What Failed', 'Cuts that break accuracy—like shrinking Whisper layers without retraining—stay out of the app. Keeping failed results and reasons makes future choices clearer.']
        ],
        stackTitle: 'Tech Stack',
        stack: [
          ['Languages', 'Python'],
          ['Backend', 'FastAPI · Pydantic'],
          ['LLM / Agent', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
          ['Serving & Speech', 'vLLM · SGLang · TensorRT-LLM · Whisper · CTranslate2'],
          ['Database', 'PostgreSQL · pgvector · Neo4j'],
          ['Infra / Tools', 'Docker · GitHub · Weights & Biases']
        ],
        linksTitle: 'Contact & Evidence',
        links: [
          ['Email', 'wkdwnsals0413@gmail.com ↗', 'mailto:wkdwnsals0413@gmail.com', false],
          ['GitHub', 'github.com/wkd09 ↗', 'https://github.com/wkd09', true],
          ['LinkedIn', 'linkedin.com/in/junmin09 ↗', 'https://www.linkedin.com/in/junmin09/', true],
          ['Gotion Evaluation Summary', 'evidence/gotion-context-eval.html ↗', './evidence/gotion-context-eval.html', false],
          ['Folio Repository', 'github.com/Folio-Ai-project/Folio ↗', 'https://github.com/Folio-Ai-project/Folio', true]
        ]
      },
      projects: {
        gotion: {
          num: '01', cat: 'Agent & Context', name: 'Gotion Agent',
          meta: 'Team project · Agent & Context', tocMeta: 'Context · Checks · Eval',
          desc: 'Fixed dropped quiz context and user rules in long chats by picking relevant history, splitting token budgets, and adding two checks before tools run.',
          metricVal: '8/15 → 13/15',
          metricSub: 'Pass rate +33.4%p<br>Input tokens -45.7% · Cost -31.8%',
          tabs: [
            { id: 'overview', label: '01 Context Manager' },
            { id: 'routing', label: '02 Pre-run Checks' },
            { id: 'evaluation', label: '03 Results' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['01 / Gotion Agent', 'Long-chat Context Design', 'Agent & Context'],
              kicker: '01 — Context Manager',
              title: 'Gotion Agent',
              hed: 'Bringing back lost quiz context by replacing an 8-turn cut with split token budgets',
              specs: [['Type', 'Team project'], ['Stack', 'Python · LangGraph']],
              narratives: [
                ['Problem', 'In an agent for notes, quizzes, and memory, asking about question #2 from an earlier quiz failed. The old server kept only the last 8 messages cut to 1,000 characters each and dropped the <code>result</code> field holding the quiz items.'],
                ['Why Not Just Keep More History?', 'A bigger chat window lets long search results push out user rules and costs more tokens. Before adding embedding search and extra latency, I <strong>picked relevant turns from up to 200 past messages</strong> and <strong>split chat (2,000 tok) and tool-output (1,600 tok) budgets</strong> to fix the missing data directly with simple rules.']
              ],
              ledger: [
                ['Candidate Pool', 'Up to 200 turns / session'],
                ['Budget Split', 'Chat 2,000 · Tool 1,600 tok']
              ],
              roleLabel: 'My Role',
              roleText: 'Built the agent pipeline, per-request tool filtering, and Context Manager (turn picking, split budgets, tool-output trimming). The full note and quiz app was built by the team.',
              figTitle: 'Before vs After — Context Builder',
              figLabel: 'Fig 01.1',
              svg: svgs.en.gotionContext,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Fix Missing Data', title: 'Keep quiz result fields', body: 'Brings back quiz questions and choices dropped by the 8-turn cut using simple question references.' },
                { accent: false, kicker: '02 · Separate Budgets', title: 'Trim tool outputs separately', body: 'Limits tool results to 1,600 tokens so long search outputs cannot push out earlier chat turns.' },
                { accent: false, kicker: '03 · Same Context', title: 'Share across Planner & Answer', body: 'Both planning and final answering read the same context so the two steps stay aligned.' }
              ],
              footnote: 'Cost is calculated from model-reported input, output, and cached tokens.',
              footnoteLink: { label: 'Eval record ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'routing', dark: false, layout: 'stacked',
              folio: ['01 / Gotion Agent', 'Tool Selection & Pre-run Checks', 'Safety'],
              kicker: '01 — Pre-run Checks',
              title: 'Separating tool choice<br>from plan checks',
              files: 'agent/core/graph.py · validator.py · critic.py',
              topCols: [
                ['01 · Why narrow tools first?', 'Sending every tool (like note search and quiz creation) at once forces the Planner to think about both which tools exist and what order to run them in. Picking allowed tools first (<code>Route → Policy</code>) keeps the prompt smaller and clearer.'],
                ['02 · Two checks before running', 'Model plans never run right away. Fast code checks (<strong>Validator</strong>) first verify the allowed list, required inputs, and step links. Then <strong>Critic</strong> checks whether a valid-looking plan actually matches what the user asked before it reaches the Executor.']
              ],
              figTitle: 'Full Flow — Request → Allowed Tools → Two Checks → Run',
              figLabel: 'Fig 01.2',
              svg: svgs.en.gotionRouting,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: 'agent/core/graph.py', title: 'State graph & tool filtering', body: 'Route and Policy filter the Registry so the Planner sees only allowed tools for that request.' },
                { accent: true, kicker: 'agents/validator.py', title: 'Rule-based code checks', body: 'Blocks unallowed tools, missing required inputs, and broken step links before anything runs.' },
                { accent: true, kicker: 'agents/critic.py', title: 'Intent & order review', body: 'Catches plans that pass format checks but call tools in an order that does not match the request.' }
              ],
              footnote: 'Tool filtering and the two checks are implemented in code; standalone routing accuracy was not measured in this test.',
              footnoteLink: { label: 'Related record ↗', href: './evidence/gotion-context-eval.html', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['01 / Gotion Agent', 'Evaluation · 15 Multi-turn Cases', 'Benchmark'],
              kicker: '01 — Results',
              title: 'Gotion Eval',
              hed: 'Pass rate rose to 86.7% while input tokens dropped by 45.7%',
              heroStat: {
                label: 'Answer Criteria Met',
                num: '8 → 13',
                unit: '/ 15 cases (+33.4%p)',
                subs: [
                  ['-45.7%', 'Input tokens (17.5k → 9.5k)'],
                  ['-31.8%', 'Est. answer-call cost']
                ]
              },
              narratives: [
                ['What Stayed Fixed', 'The rule-based Planner, Critic, Executor, and answer model (<code>gpt-4o-mini-2024-07-18</code>, temperature 0) stayed identical. <strong>Only the chat context sent to the answer tool changed.</strong>'],
                ['Trade-off & Next Steps', 'Median speed (p50) improved by <code>-371 ms</code>, while p95 rose by <code>+88 ms</code>. Since this was one run of 15 cases, next steps are adding more scenarios, repeating runs, and testing other <code>2,000 / 1,600</code> budget splits.']
              ],
              ledger: [
                ['Model', 'gpt-4o-mini-2024-07-18'],
                ['Run Setting', 'temperature 0 · single run'],
                ['Commits', 'be5324d → c1eb066']
              ],
              figTitle: 'Before vs After — Measured Metrics',
              figLabel: 'Fig 01.3',
              bars: [
                { label: 'Answer criteria pass rate (required facts & format)', delta: '+33.4%p (8/15 → 13/15)', before: ['Before', 53.3, '53.3%'], after: ['After', 86.7, '86.7%'] },
                { label: 'Model-reported input token total', delta: '-45.7% (-8,026 tok)', before: ['Before', 100, '17,577'], after: ['After', 54.3, '9,551'] },
                { label: 'Median response latency (p50)', delta: '-371 ms (-23.2%)', before: ['Before', 100, '1,596 ms'], after: ['After', 76.8, '1,225 ms'] }
              ],
              tables: [
                {
                  headers: ['Metric', 'Before', 'After', 'Change'],
                  rows: [
                    { cls: 'emph', cells: [['Final answers meeting criteria', ''], ['8 / 15', 'num'], ['13 / 15', 'num acc'], ['+5 cases', 'num acc']] },
                    { cls: '', cells: [['Input tokens total', ''], ['17,577', 'num'], ['9,551', 'num'], ['-45.7%', 'num']] },
                    { cls: '', cells: [['Input + output tokens total', ''], ['20,469', 'num'], ['12,453', 'num'], ['-39.2%', 'num']] },
                    { cls: '', cells: [['Est. answer-call cost', ''], ['$0.003921', 'num'], ['$0.002675', 'num'], ['-31.8%', 'num']] },
                    { cls: '', cells: [['Latency p50 / p95', ''], ['1,596 / 7,683 ms', 'num'], ['1,225 / 7,771 ms', 'num'], ['-371 / +88 ms', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Remaining Failure 01', title: 'Wrong answer language', body: 'Context was recovered for an English follow-up question, but the final answer still came back in Korean.' },
                { accent: false, kicker: 'Remaining Failure 02', title: 'Overly long reply on repeated text', body: 'A repeated, low-value chat caused an overly long answer that broke format checks and pushed p95 slightly higher.' }
              ],
              footnote: 'Single run of 15 fixed cases (<code>be5324d</code> → <code>c1eb066</code>). Does not include live DB search or LLM Planner. Cost reflects answer calls only; production reliability needs more testing.',
              footnoteLink: { label: 'Summary ↗', href: './evidence/gotion-context-eval.html', ext: false }
            }
          ]
        },

        folio: {
          num: '02', cat: 'Document AI & Backend', name: 'Folio',
          meta: 'Team project · Document AI', tocMeta: 'Shared Format · Parallel Run',
          desc: 'Turned different PDF (pdfplumber) and image (EasyOCR) outputs into one shared page-token format and ran 3 independent review steps in parallel.',
          metricVal: 'One Token Format',
          metricSub: 'Shared PDF/image blocks<br>3 parallel review tasks',
          tabs: [
            { id: 'overview', label: '01 Shared Format' },
            { id: 'parallel', label: '02 Parallel Run' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['02 / Folio', 'PDF & Image Input Cleanup', 'Document AI'],
              kicker: '02 — Shared Format',
              title: 'Folio',
              hed: 'Turning different PDF and image outputs into one shared token format',
              specs: [['Type', 'Team project'], ['Stack', 'FastAPI · Pydantic · pdfplumber · EasyOCR']],
              narratives: [
                ['Problem', 'Uploaded portfolios use <code>pdfplumber</code> for PDFs and <code>EasyOCR</code> for images. Sending their raw, different outputs directly forces file-type checks into layout grouping and every prompt after that.'],
                ['Why One Shared Format?', 'Right at the start, both tools convert into the same <strong>page + text + bbox</strong> tokens. That way <code>_tokens_to_blocks</code> and later analysis steps do not need to care where the text came from, and outputs fit straight into Pydantic models.']
              ],
              ledger: [
                ['PDF Tool', 'pdfplumber (text & coords)'],
                ['Image OCR', 'EasyOCR (text & bbox)'],
                ['Output Check', 'Pydantic models']
              ],
              roleLabel: 'My Role',
              roleText: 'AI Server / Backend document input cleanup, analysis prompts, Pydantic response models, and API integration.',
              figTitle: 'Input Cleanup — Different Files → Page Tokens → Layout Blocks',
              figLabel: 'Fig 02.1',
              svg: svgs.en.folioContract,
              rawCodes: [
                ['Input Example — Sample Page Tokens', `{ "page": 1, "tokens": [\n  { "text": "API",    "bbox": [48, 24, 75, 40] },\n  { "text": "Design", "bbox": [82, 24, 132, 40] }\n]}`],
                ['Output Example — Grouped Block', `[{\n  "block_id": 0,\n  "text": "API Design"\n}]`]
              ],
              stripsCols: 3,
              strips: [
                { accent: true, kicker: '01 · Hide Differences', title: 'Isolate tool differences', body: 'PDF and image quirks stay at the input step so later prompts read just one format.' },
                { accent: false, kicker: '02 · Group by Position', title: 'Merge nearby boxes', body: '<code>_tokens_to_blocks</code> groups nearby <code>bbox</code> tokens into readable layout blocks.' },
                { accent: false, kicker: '03 · Check Output', title: 'Pydantic format guard', body: 'Checks every LLM answer against fixed keys and types so API clients get reliable data.' }
              ],
              footnote: 'Box grouping in <code>_tokens_to_blocks</code> was checked with sample tokens. OCR accuracy and LLM truthfulness need separate testing.',
              footnoteLink: { label: 'pipeline.py ↗', href: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py', ext: true }
            },
            {
              id: 'parallel', dark: false, layout: 'stacked',
              folio: ['02 / Folio', 'Core First, Then Parallel Tasks', 'Fan-out / Fan-in'],
              kicker: '02 — Parallel Run',
              title: 'Core analysis first,<br>then 3 tasks in parallel',
              files: 'ai_server/engines/pipeline.py',
              topCols: [
                ['01 · Why run only part in parallel?', '<strong>Company fit, portfolio review, and growth roadmap</strong> all read the structured portfolio and core analysis, not each other. Running the core step first and launching only those 3 calls via <code>ThreadPoolExecutor(max_workers=3)</code> cuts wait time without extra orchestration tools.'],
                ['02 · Current limit & next steps', 'This version waits for all 3 tasks (All-Wait Join) to return one consistent <code>consulting</code> response, so total time follows the slowest task. Partial-success replies and matched sequential-vs.-parallel timing tests are next.']
              ],
              figTitle: 'Execution Flow — Sequential Core → 3 Parallel Tasks → Combined Response',
              figLabel: 'Fig 02.2',
              svg: svgs.en.folioParallel,
              stripsCols: 3,
              strips: [
                { accent: true, kicker: 'Output Key 01', title: 'recommended_companies', body: 'Creates matching company ideas in its own thread from the core analysis.' },
                { accent: true, kicker: 'Output Key 02', title: 'portfolio_review', body: 'Reads the same core summary to write strengths and weak points at the same time.' },
                { accent: false, kicker: 'Output Key 03 · Limit', title: 'roadmap & All-Wait Join', body: 'Joins all 3 outputs into <code>consulting</code> once done; partial results are not supported yet.' }
              ],
              footnote: 'Flow verified in public source code; exact speedup numbers are left out because matched sequential baseline logs are not available.',
              footnoteLink: { label: 'Folio Repo ↗', href: 'https://github.com/Folio-Ai-project/Folio', ext: true }
            }
          ]
        },

        chigo: {
          num: '03', cat: 'Speech AI & Speed', name: 'chi-go',
          meta: 'Team project · Speech AI', tocMeta: 'Speech · CPU Benchmark',
          desc: 'Reduced errors in short Korean golf voice commands with one smart retry and a user check step, then tested Encoder caching and model cuts on CPU.',
          metricVal: 'p95 -35.1%',
          metricSub: '31/37 accuracy kept (CPU INT8)<br>3 shrunk variants rejected',
          tabs: [
            { id: 'overview', label: '01 Speech Pipeline' },
            { id: 'evaluation', label: '02 CPU Benchmark' }
          ],
          spreads: [
            {
              id: 'overview', dark: false, layout: 'asym',
              folio: ['03 / chi-go', 'Korean Voice Commands & Safety', 'Speech AI'],
              kicker: '03 — Speech Pipeline',
              title: 'chi-go',
              hed: 'Preventing short golf command errors with one smart retry and a user check step',
              pullQuote: { main: '“2타” <span style="font-weight:400;font-size:0.74em;color:var(--muted)">(i-ta, 2 strokes)</span> <span class="pq-arrow">→</span> “있다” <span style="font-weight:400;font-size:0.74em;color:var(--muted)">(it-da, “exists”)</span>', sub: 'If a misheard short Korean number is saved right away, the golf scorecard gets corrupted.' },
              narratives: [
                ['Why Filter, Retry Once & Ask?', 'Outdoor silence and noise make Whisper invent text and run slower, so <code>Silero VAD</code> passes only real speech. Adding number hints to every clip skews normal speech and adds delay, so retry runs <strong>only once when no command is found</strong>, and the API returns <strong>confirmation choices</strong> plus the correction log instead of saving scores directly.']
              ],
              ledger: [
                ['Voice Detection', 'Silero VAD + Mel audio features'],
                ['Retry Rule', '1× number hint when missed'],
                ['Correction Log', 'Raw text + how it was fixed']
              ],
              roleLabel: 'My Role',
              roleText: 'Built the FastAPI voice command API, Whisper pipeline, score parsing, conditional retry, and CPU speed tests.',
              figTitle: 'Flow — Voice Check → Whisper → Retry on Miss → User Check',
              figLabel: 'Fig 03.1',
              svg: svgs.en.chigoSignal,
              stripsCols: 3,
              strips: [
                { accent: false, kicker: '01 · Audio Filter', title: 'Send real speech only', body: 'Silero VAD cuts silence and noise before creating Whisper Mel audio features.' },
                { accent: true, kicker: '02 · Smart Retry', title: 'Retry once only on miss', body: 'Adds Korean number hints when no command is found and reuses the Encoder output to save time.' },
                { accent: false, kicker: '03 · User Check', title: 'Protect the scorecard', body: 'Returns checked choices so the user confirms the score instead of saving errors silently.' }
              ],
              footnote: 'The voice API stops at returning choices; final score saving happens in a separate confirmation step in the app.',
              footnoteLink: { label: 'View CPU benchmark →', href: '#project-chigo/evaluation', ext: false }
            },
            {
              id: 'evaluation', dark: true, layout: 'asym-eval',
              folio: ['03 / chi-go', 'Whisper Encoder Cache & Model-Cut Tests', 'CPU Benchmark'],
              kicker: '03 — Speed Benchmark',
              title: 'chi-go',
              hed: 'Cutting CPU p95 latency by 35.1% with zero accuracy loss using Encoder caching',
              heroStat: {
                label: 'CPU API Tail Latency (p95)',
                num: '-35.1%',
                unit: '4,069 → 2,640 ms',
                subs: [
                  ['31 / 37', 'Command match kept'],
                  ['3 Rejected', 'FFN · channel · block cuts']
                ]
              },
              narratives: [
                ['Kept — Same-request Encoder Cache', 'A retry changes only the Decoder hint while the Mel audio input stays the same. Reusing the Encoder output inside the same request when model and Mel match <strong>kept 31/37 accuracy and cut p95 by 1,429 ms</strong>.'],
                ['Rejected — 5s Crop & Model Cuts', 'A 5s input crop dropped accuracy to <code>28/37</code>, and cutting FFN, channels, or blocks without retraining collapsed accuracy to <code>11/37</code> and <code>0/37</code>. All were rejected; only averaging nearby time frames (<code>1,500→750</code>) stayed a future idea.']
              ],
              figTitle: 'Exp A — CPU Command API (CTranslate2 INT8 · 111 Local Requests)',
              figLabel: 'Fig 03.2',
              bars: [
                { label: 'Tail latency (p95) — 1,429 ms faster with the same 31/37 match', delta: '-35.1%', before: ['30s Baseline', 100, '4,069 ms'], after: ['+ Encoder Cache', 64.9, '2,640 ms'] }
              ],
              tables: [
                {
                  headers: ['Setting', 'Match', 'p50', 'p95', 'Result'],
                  rows: [
                    { cls: '', cells: [['30s baseline', ''], ['31 / 37', 'num'], ['1,700 ms', 'num'], ['4,069 ms', 'num'], ['Baseline', 'num']] },
                    { cls: 'emph', cells: [['30s + same-request Encoder cache', ''], ['31 / 37', 'num acc'], ['1,585 ms', 'num'], ['2,640 ms', 'num acc'], ['Kept', 'num acc']] },
                    { cls: 'dim', cells: [['5s input + 30s retry on miss', ''], ['28 / 37', 'num'], ['459 ms', 'num'], ['2,111 ms', 'num'], ['Lower match', 'num']] }
                  ]
                },
                {
                  captionTitle: 'Exp B — Whisper small Cuts (PyTorch FP32 · No Retraining)',
                  captionFig: 'Encoder Only',
                  headers: ['Setting', 'Encoder p50', 'Match', 'Result'],
                  rows: [
                    { cls: '', cells: [['Original model', ''], ['530.1 ms', 'num'], ['27 / 37', 'num'], ['Baseline', 'num']] },
                    { cls: 'emph', cells: [['Average nearby time frames · 1,500 → 750', ''], ['282.1 ms', 'num acc'], ['29 / 37', 'num acc'], ['Candidate', 'num acc']] },
                    { cls: 'dim', cells: [['Smaller FFN · 3,072 → 2,048', ''], ['439.8 ms', 'num'], ['11 / 37', 'num'], ['Rejected', 'num']] },
                    { cls: 'dim', cells: [['512 channels / 8 blocks (separate)', ''], ['351.6 / 358.4 ms', 'num'], ['0 / 37 each', 'num'], ['Rejected', 'num']] }
                  ]
                }
              ],
              stripsCols: 2,
              strips: [
                { accent: true, kicker: 'Used in App', title: 'Same-request Encoder cache (p95 -35.1%)', body: 'Reuses audio features when model & Mel match, cutting tail latency by 1,429 ms at 31/37 match.' },
                { accent: false, kicker: 'Next Idea', title: 'Time-frame averaging (1,500 → 750)', body: 'Cuts Encoder p50 from 530.1 to 282.1 ms with 29/37 match without retraining.' }
              ],
              footnote: 'Exp A: 37 synthetic commands × 3 (111 local FastAPI requests). Exp B: 37 match cases, 6 clips × 3 speed runs. Different runtimes and scopes; real outdoor speech still needs testing.'
            }
          ]
        }
      }
    }
  };

  const t = content[lang];
  const app = document.getElementById('app');

  /* ==================== HELPERS ==================== */
  const extAttrs = (ext) => ext ? ' target="_blank" rel="noopener noreferrer"' : '';

  const getView = () => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const projectId = hash.startsWith('project-') ? hash.slice(8).split('/')[0] : '';
    return projectOrder.includes(projectId) ? `project-${projectId}` : 'home';
  };

  const languageSwitch = () => {
    const hash = window.location.hash || '#main';
    return `<div class="lang-switch" aria-label="${en ? 'Language' : '언어'}"><a href="./generated-page.html${hash}" lang="ko" ${!en ? 'aria-current="page"' : ''}>KO</a><span class="separator" aria-hidden="true">/</span><a href="./en.html${hash}" lang="en" ${en ? 'aria-current="page"' : ''}>EN</a></div>`;
  };

  const renderHeader = () => `<header class="site-header"><div class="shell header-inner"><a class="brand" href="./${page}#main" aria-label="${en ? 'Junmin Jang home' : '장준민 홈'}">${t.brand}<span>.</span></a><div class="header-actions"><nav class="primary-nav" aria-label="${en ? 'Main navigation' : '주요 메뉴'}"><a href="./${page}#projects">${t.nav.index}</a><a href="./${page}#stack">${t.nav.stack}</a><a href="./${page}#contact">${t.nav.contact}</a></nav>${languageSwitch()}</div></div></header>`;

  const renderFooter = () => `<footer class="site-footer"><div class="shell footer-inner"><span>${t.footerLeft}</span><span>${t.footerRight}</span></div></footer>`;

  const renderFolioTop = ([left, center, right]) => `<div class="folio-top"><span class="left">${left}</span><span class="center">${center}</span><span class="right">${right}</span></div>`;

  const renderStrips = (strips, cols) => {
    if (!strips || !strips.length) return '';
    return `<div class="detail-strip cols-${cols}">${strips.map(s => `<div class="detail-cell${s.accent ? ' accent' : ''}"><div class="dc-kicker">${s.kicker}</div><div class="dc-title">${s.title}</div><div class="dc-body">${s.body}</div></div>`).join('')}</div>`;
  };

  const renderFootnote = (text, link) => {
    if (!text && !link) return '';
    return `<div class="footnote-bar"><span>${text || ''}</span>${link ? `<a href="${link.href}"${extAttrs(link.ext)}>${link.label}</a>` : ''}</div>`;
  };

  const renderMiniLedger = (rows) => rows ? `<div class="mini-ledger">${rows.map(([k, v]) => `<div class="mini-ledger-row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}</div>` : '';

  const renderNarratives = (items) => (items || []).map(([h, p]) => `<div class="narrative-sec"><h3>${h}</h3><p class="body-copy">${p}</p></div>`).join('');

  /* ==================== HOME VIEW ==================== */
  const renderHome = () => {
    const c = t.cover;
    const idx = t.index;
    const col = t.colophon;

    const tocRows = projectOrder.map(id => {
      const p = t.projects[id];
      return `<a class="cover-toc-row" href="./${page}#project-${id}"><span class="idx">${p.num}</span><span class="proj">${p.name}</span><span class="meta">${p.tocMeta} ↗</span></a>`;
    }).join('');

    const ledgerRows = projectOrder.map(id => {
      const p = t.projects[id];
      return `<a class="ledger-row" href="./${page}#project-${id}">
        <div class="ledger-num">${p.num}</div>
        <div class="ledger-title-col"><div class="cat">${p.cat}</div><div class="name">${p.name}</div><div class="pages">${p.meta}</div></div>
        <div class="ledger-desc">${p.desc}</div>
        <div class="ledger-metric"><div class="val">${p.metricVal}</div><div class="sub">${p.metricSub}</div><span class="row-cta">${idx.cta}</span></div>
      </a>`;
    }).join('');

    return `<main id="main" tabindex="-1">
      <section class="cover-section" aria-label="${en ? 'Cover' : '표지'}">
        <div class="shell">
          ${renderFolioTop(en ? ['01 / COVER', 'JUNMIN JANG', 'AI SYSTEMS · AGENT · SPEECH'] : ['01 / 표지', '장준민 · AI 엔지니어', 'AI 시스템 · 에이전트 · 음성'])}
          <div class="cover-grid">
            <div class="cover-left">
              <div class="cover-reg"><span class="accent-dot" aria-hidden="true"></span><span>${c.reg}</span></div>
              <div class="cover-title-block">
                <h1 class="cover-wordmark">${c.wordmark}<span class="mark">.</span></h1>
                <p class="cover-statement">${c.statement}</p>
              </div>
            </div>
            <div class="cover-right">
              <div class="cover-author">
                <div class="cover-author-name">${c.authorName}</div>
                <div class="cover-author-en">${c.authorEn}</div>
              </div>
              <nav class="cover-toc" aria-label="${en ? 'Selected projects' : '프로젝트 목차'}">${tocRows}</nav>
              <div class="cover-contact">${c.contacts.map(item => `<a href="${item.href}"${extAttrs(item.ext)}>${item.label}</a>`).join('')}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="index-section" id="projects" aria-labelledby="index-heading">
        <div class="shell">
          ${renderFolioTop([idx.topLeft, idx.topCenter, idx.topRight])}
          <div class="index-head">
            <h2 id="index-heading">${idx.title}</h2>
            <p>${idx.intro}</p>
          </div>
          <div class="ledger-list">${ledgerRows}</div>
          <div class="index-stack-strip"><span>${idx.stackStrip}</span><span>01—03</span></div>
        </div>
      </section>

      <section class="colophon-section" id="stack" aria-labelledby="colophon-heading">
        <div class="shell">
          ${renderFolioTop([col.topLeft, col.topCenter, col.topRight])}
          <div class="colophon-grid">
            <div class="colophon-left">
              <div class="kicker">${col.kicker}</div>
              <h2 class="colophon-hed" id="colophon-heading">${col.heading}</h2>
              <p class="body-copy">${col.lead}</p>
              <div class="principle-list">${col.principles.map(([pt, pd]) => `<div class="principle-row"><div class="pt">${pt}</div><div class="pd">${pd}</div></div>`).join('')}</div>
            </div>
            <div class="colophon-right">
              <div>
                <div class="colophon-subhead">${col.stackTitle}</div>
                <div class="stack-ledger">${col.stack.map(([cat, val]) => `<div class="stack-row"><span class="cat">${cat}</span><span class="val">${val}</span></div>`).join('')}</div>
              </div>
              <div id="contact">
                <div class="colophon-subhead">${col.linksTitle}</div>
                <div class="link-ledger">${col.links.map(([label, text, href, ext]) => `<div class="link-row"><span>${label}</span><a href="${href}"${extAttrs(ext)}>${text}</a></div>`).join('')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>`;
  };

  /* ==================== CASE STUDY SPREAD RENDERERS ==================== */
  const renderSpread = (s) => {
    const darkCls = s.dark ? ' spread-dark' : '';
    const figBar = `<div class="visual-caption-bar"><span class="title">${s.figTitle}</span><span class="fig">${s.figLabel}</span></div>`;

    if (s.layout === 'asym') {
      const specsHtml = s.specs ? `<div class="spec-line">${s.specs.map(([k, v]) => `<span><strong>${k}</strong> ${v}</span>`).join('')}</div>` : '';
      const pqHtml = s.pullQuote ? `<div class="pull-quote"><div>${s.pullQuote.main}</div><div class="pq-sub">${s.pullQuote.sub}</div></div>` : '';
      const rawHtml = s.rawCodes ? `<div class="raw-code-grid">${s.rawCodes.map(([cap, code]) => `<div class="raw-code"><div class="cap">${cap}</div><pre>${code}</pre></div>`).join('')}</div>` : '';

      return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
        <div class="shell">
          ${renderFolioTop(s.folio)}
          <div class="spread-asym">
            <div class="col-story">
              <div class="kicker">${s.kicker}</div>
              <h1 class="proj-title" id="${s.id}-heading">${s.title}</h1>
              <h2 class="editorial-hed">${s.hed}</h2>
              ${specsHtml}
              ${pqHtml}
              ${renderNarratives(s.narratives)}
              ${renderMiniLedger(s.ledger)}
              <div class="role-strip"><div class="r-lbl">${s.roleLabel}</div><p>${s.roleText}</p></div>
            </div>
            <div class="col-visual">
              ${figBar}
              <div class="schematic-wrap">${s.svg}</div>
              ${rawHtml}
              ${renderStrips(s.strips, s.stripsCols)}
              ${renderFootnote(s.footnote, s.footnoteLink)}
            </div>
          </div>
        </div>
      </section>`;
    }

    if (s.layout === 'stacked') {
      return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
        <div class="shell">
          ${renderFolioTop(s.folio)}
          <div class="spread-stacked">
            <div class="stacked-top">
              <div>
                <div class="kicker">${s.kicker}</div>
                <h2 class="proj-title stacked-title" id="${s.id}-heading">${s.title}</h2>
                <div class="stacked-files">${s.files}</div>
              </div>
              ${s.topCols.map(([lbl, copy]) => `<div><div class="micro-label">${lbl}</div><p class="body-copy">${copy}</p></div>`).join('')}
            </div>
            <div>
              ${figBar}
              <div class="schematic-wrap">${s.svg}</div>
              ${renderStrips(s.strips, s.stripsCols)}
              ${renderFootnote(s.footnote, s.footnoteLink)}
            </div>
          </div>
        </div>
      </section>`;
    }

    // Dark benchmark spread: asym-eval
    const h = s.heroStat;
    const barsHtml = s.bars ? `<div class="swiss-bars">${s.bars.map(b => `<div>
      <div class="s-bar-head"><span class="lbl">${b.label}</span><span class="delta">${b.delta}</span></div>
      <div class="s-bar-row"><span>${b.before[0]}</span><div class="s-bar-track"><div class="s-bar-fill base" style="width:${b.before[1]}%"></div></div><span class="s-bar-val">${b.before[2]}</span></div>
      <div class="s-bar-row"><span>${b.after[0]}</span><div class="s-bar-track"><div class="s-bar-fill after" style="width:${b.after[1]}%"></div></div><span class="s-bar-val">${b.after[2]}</span></div>
    </div>`).join('')}</div>` : '';

    const tablesHtml = (s.tables || []).map((tbl, i) => {
      const cap = tbl.captionTitle ? `<div class="visual-caption-bar benchmark-section-gap"><span class="title">${tbl.captionTitle}</span><span class="fig">${tbl.captionFig || ''}</span></div>` : '';
      return `${cap}<div class="table-scroll" role="region" aria-label="${tbl.captionTitle || s.figTitle} ${i + 1}" tabindex="0"><table class="ledger-table">
        <thead><tr>${tbl.headers.map((hd, idx) => `<th scope="col"${idx > 0 ? ' class="num"' : ''}>${hd}</th>`).join('')}</tr></thead>
        <tbody>${tbl.rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${r.cells.map(([val, cls]) => `<td${cls ? ` class="${cls}"` : ''}>${val}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }).join('');

    return `<section class="spread${darkCls}" id="${s.id}" aria-labelledby="${s.id}-heading">
      <div class="shell">
        ${renderFolioTop(s.folio)}
        <div class="spread-asym">
          <div class="col-story">
            <div class="kicker">${s.kicker}</div>
            <h2 class="proj-title" id="${s.id}-heading">${s.title}</h2>
            <h3 class="editorial-hed">${s.hed}</h3>
            <div class="hero-stat-block">
              <div class="micro-label">${h.label}</div>
              <div class="hero-stat-row"><span class="hero-num">${h.num}</span><span class="hero-stat-unit">${h.unit}</span></div>
              <div class="hero-sub-stats">${h.subs.map(([v, l]) => `<div><div class="hero-sub-val">${v}</div><div class="hero-sub-lbl">${l}</div></div>`).join('')}</div>
            </div>
            ${renderNarratives(s.narratives)}
            ${s.ledger ? `<div style="margin-top:auto">${renderMiniLedger(s.ledger)}</div>` : ''}
          </div>
          <div class="col-visual">
            ${figBar}
            ${barsHtml}
            ${tablesHtml}
            ${renderStrips(s.strips, s.stripsCols)}
            ${renderFootnote(s.footnote, s.footnoteLink)}
          </div>
        </div>
      </div>
    </section>`;
  };

  const renderProject = (id) => {
    const p = t.projects[id];
    const idx = projectOrder.indexOf(id);
    const prevId = projectOrder[(idx - 1 + projectOrder.length) % projectOrder.length];
    const nextId = projectOrder[(idx + 1) % projectOrder.length];
    const prev = t.projects[prevId];
    const next = t.projects[nextId];

    const subbar = `<div class="case-subbar"><div class="shell case-subbar-inner">
      <a class="back-link" href="./${page}#projects">${t.back}</a>
      <nav class="case-tabs" aria-label="${en ? 'Case study sections' : '프로젝트 섹션 목차'}">${p.tabs.map(tab => `<a href="#project-${id}/${tab.id}">${tab.label}</a>`).join('')}</nav>
    </div></div>`;

    const pager = `<nav class="case-pager" aria-label="${en ? 'Project navigation' : '프로젝트 이동'}"><div class="shell case-pager-grid">
      <a class="pager-link prev" href="./${page}#project-${prevId}"><span class="pager-dir">← ${t.pagerPrev}</span><span class="pager-title">${prev.num} ${prev.name}</span></a>
      <a class="pager-index" href="./${page}#projects">${t.pagerIndex}</a>
      <a class="pager-link next" href="./${page}#project-${nextId}"><span class="pager-dir">${t.pagerNext} →</span><span class="pager-title">${next.num} ${next.name}</span></a>
    </div></nav>`;

    return `<main id="main" tabindex="-1">${subbar}${p.spreads.map(renderSpread).join('')}${pager}</main>`;
  };

  /* ==================== ROUTER & RENDER ==================== */
  let currentView = null;

  function moveToHash(project) {
    if (project) {
      const section = window.location.hash.split('/')[1];
      if (section) {
        requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'instant', block: 'start' }));
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else if (window.location.hash && window.location.hash !== '#main') {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function render() {
    const view = getView();
    const project = view.startsWith('project-') ? view.slice(8) : null;
    const skip = document.querySelector('.skip-link');
    if (skip) skip.href = project ? `#project-${project}/overview` : '#main';

    if (currentView === view && app.hasChildNodes()) {
      const hash = window.location.hash || '#main';
      const koLink = app.querySelector('.lang-switch a[lang="ko"]');
      const enLink = app.querySelector('.lang-switch a[lang="en"]');
      if (koLink) koLink.href = `./generated-page.html${hash}`;
      if (enLink) enLink.href = `./en.html${hash}`;
      moveToHash(project);
      return;
    }

    currentView = view;
    app.innerHTML = renderHeader() + (project ? renderProject(project) : renderHome()) + renderFooter();

    document.title = project
      ? `${t.projects[project].name} — ${en ? 'Junmin Jang' : '장준민'}`
      : t.docTitleHome;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = project ? `${t.projects[project].name}: ${t.projects[project].desc}` : t.metaDescription;
    }

    moveToHash(project);
  }

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (event) => {
      const hash = skipLink.getAttribute('href');
      document.documentElement.classList.add('keyboard-jump');
      requestAnimationFrame(() => document.documentElement.classList.remove('keyboard-jump'));
      if (hash === '#main') {
        const main = document.getElementById('main');
        if (main) {
          event.preventDefault();
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: 'start' });
        }
        return;
      }
      const match = hash.match(/^#project-([a-z0-9-]+)\/overview$/);
      if (!match) return;
      event.preventDefault();
      history.pushState(null, '', hash);
      const target = document.getElementById('overview-heading');
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      }
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
