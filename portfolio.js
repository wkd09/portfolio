/* One content source drives both static entry points. A hash is a direct-linkable view. */
(() => {
  const lang = document.body.dataset.lang === 'en' ? 'en' : 'ko';
  const english = lang === 'en';
  const page = english ? 'en.html' : 'generated-page.html';
  const base = {
    gotion: {
      slug: 'gotion', name: 'Gotion Agent', kind: 'LLM Agent',
      status: { ko: '평가된 프로토타입', en: 'Evaluated prototype' },
      repo: '',
      evidence: './evidence/gotion-context-eval.html'
    },
    defapi: {
      slug: 'defapi', name: 'defAPI', kind: 'Security API',
      status: { ko: 'MVP · fixture 단위 검증', en: 'MVP · fixture-tested' },
      repo: 'https://github.com/wkd09/defAPI',
      evidence: 'https://github.com/wkd09/defAPI/blob/main/tests/test_agents.py'
    },
    folio: {
      slug: 'folio', name: 'Folio', kind: 'Document analysis',
      status: { ko: '팀 프로토타입 · 구현 확인', en: 'Team prototype · code reviewed' },
      repo: 'https://github.com/Folio-Ai-project/Folio',
      evidence: 'https://github.com/Folio-Ai-project/Folio/blob/main/ai_server/engines/pipeline.py'
    }
  };
  const copy = {
    ko: {
      nav: { work: '프로젝트', stack: '기술', contact: '연락' },
      heroKicker: 'AI SYSTEMS · AGENT ENGINEERING',
      heroTitle: '<span class="display-line">AI</span><span class="display-line display-muted">ENGINEER<span class="display-period">.</span></span>',
      heroLead: '문제를 정의하고, 성능과 신뢰를 검증해 안정적인 서비스를 만듭니다. Agent와 AI 백엔드의 구현을 실험으로 확인합니다.',
      heroSupport: '프로젝트별 담당 범위와 평가 조건, 확인된 결과와 한계를 함께 기록합니다.',
      metaDescription: '장준민의 AI 엔지니어링 포트폴리오. Agent 문맥 평가, 보안 분석 API, 문서 분석 프로토타입의 구현 범위와 근거를 소개합니다.',
      heroAction: '프로젝트 보기', heroSource: 'GitHub 저장소',
      workEyebrow: '01 / Selected work', workTitle: '프로젝트',
      workIntro: '문제, 담당 범위, 검증 방법을 빠르게 살펴보고 상세 기록에서 판단 근거를 확인할 수 있습니다.',
      labels: { problem: '문제', contribution: '담당 범위', result: '검증', status: '현재 상태' },
      tableHeaders: ['지표', '개선 전', '개선 후', '변화'],
      tableScrollHint: '작은 화면에서는 표를 좌우로 스크롤해 모든 열을 볼 수 있습니다.',
      scopeNote: '개인 기여 표기는 본인 제공 설명입니다. 코드와 실험 결과는 확인했지만, 작성자 정보만으로 팀 내 설계 책임 전체를 독립 검증하지는 않았습니다.',
      stackEyebrow: '02 / STACK', stackTitle: '기술 스택',
      stack: [
        ['Languages', 'Python'],
        ['Backend', 'FastAPI · Pydantic'],
        ['LLM / Agent', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
        ['Serving', 'vLLM · SGLang · TensorRT-LLM'],
        ['Database', 'PostgreSQL · pgvector · Neo4j'],
        ['Infra / Tools', 'Docker · GitHub · Weights & Biases']
      ],
      contactEyebrow: '03 / Contact', contactTitle: '기술적 판단을 이야기해요.',
      contactBody: 'Agent, AI 백엔드, 모델 시스템에 관한 구현·평가 경험을 더 이야기하고 싶다면 연락해 주세요.',
      mail: '이메일 보내기', blog: '기술 기록 저장소',
      back: '← 프로젝트 목록으로', detailNav: ['개요', '기여', '구현', '평가', '판단과 한계'],
      detailHeaders: ['프로젝트 개요', '담당 범위', '설계와 구현', '평가와 근거', '판단과 한계'],
      detailEyebrow: '프로젝트 상세', repoLabel: '프로젝트 저장소 ↗', evidenceLabel: '코드 근거 ↗', summaryLabel: '평가 방법과 결과 요약 ↗',
      roleNote: '팀 내 직접 기여 범위는 본인 설명을 바탕으로 기재했습니다. 코드 존재만으로 개인 작성이나 설계 책임을 단정하지 않습니다.',
      footer: '근거가 확인된 구현과 평가만 성과로 표시합니다.'
    },
    en: {
      nav: { work: 'Work', stack: 'Stack', contact: 'Contact' },
      heroKicker: 'AI SYSTEMS · AGENT ENGINEERING',
      heroTitle: '<span class="display-line">AI</span><span class="display-line display-muted">ENGINEER<span class="display-period">.</span></span>',
      heroLead: 'I define problems, then test system performance and reliability through implementation and experiments.',
      heroSupport: 'Each project states contribution scope, evaluation conditions, supported results, and limitations.',
      metaDescription: 'Junmin Jang’s AI engineering portfolio: agent-context evaluation, a security-analysis API, and a document-analysis prototype, with implementation scope and evidence.',
      heroAction: 'Explore projects', heroSource: 'GitHub profile',
      workEyebrow: '01 / Selected work', workTitle: 'Projects',
      workIntro: 'Scan the problem, contribution, and evidence here; open a case study for the reasoning and limitations.',
      labels: { problem: 'Problem', contribution: 'Contribution', result: 'Evidence', status: 'Status' },
      tableHeaders: ['Metric', 'Before', 'After', 'Change'],
      tableScrollHint: 'On small screens, scroll the table horizontally to view all columns.',
      scopeNote: 'Contribution statements are based on my account. I inspected code and evaluation artifacts, but commit authorship alone cannot establish the full extent of design ownership in a team.',
      stackEyebrow: '02 / STACK', stackTitle: 'Technical stack',
      stack: [
        ['Languages', 'Python'],
        ['Backend', 'FastAPI · Pydantic'],
        ['LLM / Agent', 'LangGraph · Hugging Face Transformers · PEFT · TRL'],
        ['Serving', 'vLLM · SGLang · TensorRT-LLM'],
        ['Database', 'PostgreSQL · pgvector · Neo4j'],
        ['Infra / Tools', 'Docker · GitHub · Weights & Biases']
      ],
      contactEyebrow: '03 / Contact', contactTitle: 'Let’s discuss the engineering.',
      contactBody: 'I welcome conversations about agents, AI backends, and how to evaluate model-powered systems.',
      mail: 'Email me', blog: 'Engineering notes repository',
      back: '← Back to projects', detailNav: ['Overview', 'Contribution', 'Build', 'Evaluation', 'Trade-offs'],
      detailHeaders: ['Overview', 'My contribution', 'Design and implementation', 'Evaluation and evidence', 'Trade-offs and limits'],
      detailEyebrow: 'Project case study', repoLabel: 'Project repository ↗', evidenceLabel: 'Code evidence ↗', summaryLabel: 'Evaluation method and results summary ↗',
      roleNote: 'My contribution is based on my account. Code presence alone cannot prove individual authorship or design ownership.',
      footer: 'Only source-backed implementation and evaluation are presented as outcomes.'
    }
  };
  const cases = {
    ko: {
      gotion: {
        purpose: '사용자의 자연어 요청을 노트 검색·답변, 퀴즈, 메모리 기능에 연결하는 팀 Agent 시스템.',
        problem: '긴 대화에서는 최근 조건이나 과거 퀴즈 결과가 최종 답변에서 빠졌습니다. 최근 메시지 8개를 각각 1,000자로 제한하는 방식은 최신 조건을 잘라내고 result 필드를 놓칠 수 있었습니다.',
        contribution: '본인 설명 기준, 팀 프로젝트에서 Agent 파이프라인과 요청별 Tool 노출, Context Manager의 이력 선택·예산·Tool 출력 압축을 맡았습니다. 노트·퀴즈 서비스 전체는 팀 결과물입니다.',
        method: '그래프 실행 전에 현재 질문과 세션 이력을 Context Manager에 전달합니다. 최대 200개 후보 중 최근 발화와 질문의 단어·이전 대화 참조·퀴즈 언급을 이용해 관련 이력을 고르고, 대화 2,000토큰과 Tool 결과 1,600토큰의 별도 예산으로 구성합니다. 이 문맥은 Planner와 답변 Tool이 함께 사용하며, 임베딩 기반 의미 검색은 아닙니다.',
        flow: ['질문 + 세션 이력', 'Context Manager', '문맥을 Planner·답변 Tool에 전달', '검증·실행', 'Tool 결과 압축', '답변 생성'],
        builds: [
          ['책임 분리', 'Agent 그래프는 Route, Policy, Planner, Validator, Critic, Executor, Result Validator, Memory로 단계를 나눕니다. 코드에서 구조를 확인했으며, 각 단계의 운영 효과를 별도로 입증한 것은 아닙니다.'],
          ['문맥 선택', '코드의 규칙 기반 분석은 질문의 단어, 과거 대화 참조, 퀴즈 관련 표현을 사용합니다. 최신 발화를 우선하고 사용자 조건과 퀴즈 결과를 선택하며, 검색 결과는 출처와 관련 사실 중심으로 압축합니다. 임베딩 검색은 아닙니다.'],
          ['토큰 예산', '문맥 선택에는 o200k_base를 사용해 길이를 추정합니다. 실제 과금과 비용 계산은 모델이 반환한 입력·출력·캐시 토큰을 기준으로 합니다. 제공자가 달라지면 추정 토큰과 청구 토큰이 다를 수 있습니다.']
        ],
        evalIntro: '고정 멀티턴 사례 15건(일반 대화 13건, 노트 답변 2건)을 개선 전후 각각 한 번 실행했습니다. 같은 Agent 그래프에서 규칙 Planner·Critic·Executor와 실제 LLM 답변 Tool을 사용하고, 모델은 gpt-4o-mini-2024-07-18(temperature 0)로 고정했습니다. 저장된 답변을 사례별 필수 사실·형식 기준으로 검토했으며, 바꾼 변수는 답변 Tool에 제공한 문맥입니다. 실제 DB 검색과 LLM Planner는 평가에서 제외했습니다.',
        metric: '8/15 → 13/15', metricLabel: '사례별 최종 답변 기준 충족 · 53.3% → 86.7%',
        metricRows: [
          ['사례별 답변 기준 충족', '8/15 · 53.3%', '13/15 · 86.7%', '+5건'],
          ['입력 토큰 합계', '17,577', '9,551', '−45.7%'],
          ['입력·출력 토큰 합계', '20,469', '12,453', '−39.2%'],
          ['답변 호출 비용 추정 합계', '$0.003921', '$0.002675', '−31.8%'],
          ['지연시간 p50', '1,596 ms', '1,225 ms', '−371 ms'],
          ['지연시간 p95', '7,683 ms', '7,771 ms', '+88 ms']
        ],
        evaluations: [
          ['해석 범위', '표의 토큰과 지연시간은 15건 합계 또는 사례별 분포 통계입니다. 반복 실행은 없어 재현성이나 운영 트래픽을 대표하지 않습니다.'],
          ['비용 산정', '비용은 15건 답변 호출의 추정 합계입니다. 모델 보고 입력·출력·캐시 토큰과 평가 보고서에 기록된 당시 단가를 사용했습니다. 실제 청구액이나 전체 Agent/API 비용이 아니며 캐시 사용량은 실행 순서의 영향을 받습니다.']
        ],
        choices: [
          ['왜 더 많은 이력을 그대로 보내지 않았나', '전송량 증가보다 최신 조건과 관련된 오래된 정보의 보존이 중요했습니다. 질문별 선택과 예산 제한을 결합했습니다.'],
          ['남은 실패', '영어 답변 요청에도 한국어로 응답한 사례와 반복 문자 이력을 장황하게 출력한 사례가 개선 후에도 실패했습니다.'],
          ['예산의 한계', '2,000·1,600토큰은 구현에 설정된 상한입니다. 이 평가로 최적 예산을 찾거나 다른 예산과 비교하지 않았습니다.']
        ],
        list: { problem: '긴 대화에서 관련 조건·퀴즈 결과가 답변에서 누락됨', contribution: '질문 관련 이력 선택과 토큰 예산을 Agent 문맥에 연결', result: '15건 평가: 답변 기준 8/15 → 13/15' },
        facts: [['구성', '팀 프로젝트'], ['상태', 'Agent 문맥 비교 평가 기록'], ['범위', '운영 트래픽 성능은 미측정']]
      },
      defapi: {
        purpose: 'Semgrep·Trivy·CodeQL 보안 스캔 결과를 API가 사용할 수 있는 공통 형태로 묶는 FastAPI 기반 MVP.',
        problem: '세 스캐너는 JSON·SARIF 구조와 실패 방식이 달라 원본 출력을 그대로 넘기면 보고서와 수정 제안 단계에 스캐너별 분기가 퍼집니다.',
        contribution: '본인 설명 기준, FastAPI 엔드포인트, scanner wrapper, Finding 모델, LangGraph 흐름, fixture 테스트 구성을 맡았습니다. 개인 설계 책임의 전체 범위는 저장소만으로 독립 확인할 수 없습니다.',
        method: '스캐너별 command와 parser를 wrapper로 격리하고, 결과를 Pydantic Finding으로 정규화합니다. LangGraph가 scan→report→repair→review를 연결하지만 원본 프로젝트 파일을 자동 변경하지는 않습니다.',
        flow: ['코드 입력', '3종 scanner wrapper', 'Finding 정규화', '보고서', '수정 제안 / 리뷰'],
        builds: [
          ['실행 경계', 'CLI 실행, timeout, 상태 기록을 공통화하고 스캐너별 출력 해석만 각 wrapper에 남겼습니다.'],
          ['내부 계약', '각 결과를 Finding으로 변환해 이후 단계가 스캐너 원본 형식에 직접 의존하지 않게 했습니다.'],
          ['실패 상태의 한계', '스캐너 결과에는 실패 상태가 남지만, ReportGenerator는 모든 결과 조합에서 보고서 상태를 completed로 지정합니다. 따라서 보고서 상태만으로 스캔 전체의 성공 여부를 판단할 수 없습니다.']
        ],
        evalIntro: 'FakeScanner와 FailingLLM 기반 단위 테스트는 정상 결과 수집, 실패 상태 보존, repair/review 결과 부착을 확인합니다. eval/eval.py에는 취약 코드 수정 질문 5개가 정의돼 있습니다.',
        metric: null,
        evaluations: [
          ['확인된 구현', 'README와 scanner wrapper, Finding 모델, Agent 테스트에서 구조와 실패 경계를 확인했습니다.'],
          ['측정되지 않은 것', '5개 사례의 기준선 대비 성능·정확도 결과나 실제 스캐너 실행의 운영 지연시간은 확인하지 못했습니다.']
        ],
        choices: [
          ['공통 Finding 계약', '스캐너별 원본을 후속 단계마다 해석하는 대신 입력 경계에서 정규화했습니다. 새 스캐너에는 별도 parser가 필요하고, 정규화만으로 탐지 품질을 보장하지는 않습니다.'],
          ['안전한 범위', '현재는 수정 제안과 리뷰를 반환할 뿐 파일 패치, 격리 실행, 재스캔은 수행하지 않습니다. 이를 자동 보안 수정 서비스로 표현하지 않습니다.']
        ],
        list: { problem: '서로 다른 스캐너 출력이 보고서 흐름을 복잡하게 만듦', contribution: 'wrapper와 공통 Finding 계약을 통한 경계 구성', result: '3종 wrapper·5개 평가 fixture 구성; 품질 개선 수치 없음' },
        facts: [['구성', '저장소 기반 MVP'], ['상태', 'fixture 단위 검증'], ['범위', '자동 패치·재스캔 없음']]
      },
      folio: {
        purpose: '학생·주니어 개발자가 PDF 또는 이미지 포트폴리오를 올리면 구조화된 분석과 개선 방향을 받는 팀 프로토타입.',
        problem: 'PDF와 이미지의 텍스트 추출 방식이 달라 분석 계층에 파일별 분기가 생기고, 여러 LLM 분석을 한 응답으로 묶을 때 대기 시간이 길어질 수 있습니다.',
        contribution: '본인 설명 기준, 팀 프로젝트에서 AI Server / Backend를 맡아 PDF·이미지 입력 처리, 분석 프롬프트, 응답 모델, API 연동에 참여했습니다. 독립적인 개인 기여 기록은 제한적입니다.',
        method: 'PDF는 pdfplumber, 이미지는 EasyOCR로 처리한 뒤 텍스트와 좌표를 공통 구조로 변환합니다. 핵심 분석 뒤 상세 분석 세 요청을 ThreadPoolExecutor(max_workers=3)로 실행합니다. Pydantic 모델은 응답 필드 구조를 제한하지만 생성된 평가 내용의 사실성을 검증하지는 않습니다.',
        flow: ['PDF / 이미지', '텍스트·좌표 추출', '공통 블록', 'LLM 구조화', '분석 요청', 'API 응답'],
        builds: [
          ['입력 표준화', '파일별 텍스트 추출 차이를 파싱 경계에 두어 이후 구조화 단계가 같은 페이지·블록 입력을 사용하게 했습니다.'],
          ['응답 계약', 'Pydantic 파싱으로 응답 필드와 자료형을 제한합니다. 내용의 정확성이나 근거 충실도까지 보장하지는 않습니다.'],
          ['독립 분석 병렬화', '핵심 컨설팅 이후 회사 추천·리뷰·로드맵 요청을 3개 작업자로 병렬 호출하는 코드를 확인했습니다.']
        ],
        evalIntro: '저장소 코드에서 병렬 분석과 시간 기록 지점을 확인할 수 있습니다. 다만 이전 포트폴리오에 표시됐던 전후 응답시간·토큰 수는 원본 기록과 비교 조건이 없어 성과 수치로 싣지 않았습니다.',
        evaluations: [
          ['확인된 구현', 'ai_server/engines/pipeline.py의 추출→구조화→컨설팅 흐름과 3개 상세 분석의 병렬 호출을 확인했습니다.'],
          ['해석 범위', '동일 입력·모델·실행 조건의 전후 비교 기록을 찾지 못했으므로 지연시간 개선이나 분석 품질 향상을 주장하지 않습니다.']
        ],
        choices: [
          ['공통 입력 계약', 'PDF와 이미지 처리는 분리하되 LLM 분석으로 들어가는 표현을 통일했습니다. OCR 품질과 레이아웃 오류는 계속 영향을 줄 수 있습니다.'],
          ['병렬화의 범위', '상세 분석 호출을 겹치게 실행하는 코드가 있지만 실제 사용자 체감 지연·품질 향상은 원본 측정 자료 없이 주장하지 않습니다.']
        ],
        list: { problem: 'PDF와 이미지 입력 차이, 여러 분석 요청의 대기 시간', contribution: '공통 입력 계약과 분석 응답/API 흐름 구성', result: '입력 표준화·독립 분석 3개 병렬 호출 코드 확인' },
        facts: [['구성', '팀 프로젝트'], ['상태', '팀 프로토타입'], ['범위', '분석 품질 개선 수치 비게시']]
      }
    },
    en: {
      gotion: {
        purpose: 'A team-built agent that routes natural-language requests to note retrieval, answers, quizzes, and memory features.',
        problem: 'In long conversations, recent constraints or earlier quiz results did not always reach the final answer. Keeping only the last eight messages and truncating each to 1,000 characters could remove a recent condition and omit information stored in result fields.',
        contribution: 'By my account, I worked on the agent pipeline, request-specific tool exposure, and Context Manager selection, budgets, and tool-output compression in a team project. The note and quiz product as a whole is a team result.',
        method: 'Before graph execution, the current query and session history go through a Context Manager. It selects recent turns and relevant history from up to 200 candidates using query terms, history-reference cues, and quiz cues, then applies separate 2,000-token history and 1,600-token tool-context budgets. The assembled history is shared with the Planner and answer tools. This is not embedding-based semantic retrieval.',
        flow: ['Question + session history', 'Context Manager', 'Context to Planner / answer tools', 'Validate and execute', 'Compress tool output', 'Generate answer'],
        builds: [
          ['Separated responsibilities', 'The code defines Route, Policy, Planner, Validator, Critic, Executor, Result Validator, and Memory nodes. Their presence does not by itself prove production impact for each stage.'],
          ['Selected context', 'Rule-based query terms, history references, and quiz cues guide selection. Recent turns take priority; user constraints and quiz results can be retained. Tool results are compressed around relevant sources and facts. This is not embedding retrieval.'],
          ['Token budget', 'o200k_base estimates context length. Actual billing and cost analysis use model-reported input, output, and cached tokens. Estimated and billed token counts can differ across providers.']
        ],
        evalIntro: 'Fifteen fixed multi-turn cases (13 chat and 2 note-answer cases) ran once before and once after the change. The same graph used a rule planner, critic, executor, and real LLM answer tool with gpt-4o-mini-2024-07-18 at temperature 0. Saved answers were reviewed against case-specific required facts and formats. Only the context passed to the answer tool changed. Live DB retrieval and LLM planning were excluded.',
        metric: '8/15 → 13/15', metricLabel: 'Final answers meeting case criteria · 53.3% → 86.7%',
        metricRows: [
          ['Answers meeting case criteria', '8/15 · 53.3%', '13/15 · 86.7%', '+5 cases'],
          ['Total input tokens', '17,577', '9,551', '−45.7%'],
          ['Total input + output tokens', '20,469', '12,453', '−39.2%'],
          ['Estimated total answer-call cost', '$0.003921', '$0.002675', '−31.8%'],
          ['Latency p50', '1,596 ms', '1,225 ms', '−371 ms'],
          ['Latency p95', '7,683 ms', '7,771 ms', '+88 ms']
        ],
        evaluations: [
          ['Interpretation', 'Token totals and latency statistics cover the 15 cases. There were no repeated runs, so these figures do not establish reproducibility or production performance.'],
          ['Cost method', 'The estimate totals 15 answer calls using model-reported input, output, and cached tokens with prices recorded in the evaluation report at the time. It is not an invoice or total agent/API cost. Cache usage depends on execution order.']
        ],
        choices: [
          ['Why not send more history?', 'Preserving relevant old information and recent conditions mattered more than sending a longer unfiltered transcript. Selection and budgets were combined.'],
          ['Remaining failures', 'The improved version still answered in Korean despite an English request and expanded low-information repeated text into a lengthy response.'],
          ['Budget limitation', 'The 2,000- and 1,600-token values are configured limits. This evaluation did not compare alternative budgets or establish an optimum.']
        ],
        list: { problem: 'Long conversations dropped relevant constraints and quiz results', contribution: 'Connected question-relevant history and token budgets to agent context', result: '15-case test: 8/15 → 13/15 answers met criteria' },
        facts: [['Team', 'Team project'], ['Status', 'Agent context comparison recorded'], ['Scope', 'No production-traffic metric']]
      },
      defapi: {
        purpose: 'A FastAPI MVP that maps Semgrep, Trivy, and CodeQL scanner output into a common contract for security reports.',
        problem: 'The scanners return different JSON or SARIF structures and failure states. Passing raw output downstream would spread scanner-specific branches through reporting and repair suggestions.',
        contribution: 'By my account, I worked on FastAPI endpoints, scanner wrappers, the Finding model, the LangGraph workflow, and fixture tests. The repository alone cannot independently establish the full extent of my design ownership.',
        method: 'Scanner-specific commands and parsers stay behind wrappers. Results become Pydantic Finding objects. LangGraph connects scan→report→repair→review, but does not automatically modify the source project.',
        flow: ['Code input', 'Three scanner wrappers', 'Finding normalization', 'Report', 'Repair suggestion / review'],
        builds: [
          ['Execution boundary', 'Shared execution handles CLI invocation, timeouts, and status recording; each wrapper interprets its own output.'],
          ['Internal contract', 'Converting scanner output to Finding keeps downstream steps from depending directly on each native format.'],
          ['Failure-state boundary', 'Scanner results retain failure states, but ReportGenerator sets the report status to completed for every result combination. The report status alone therefore does not establish that every scan succeeded.']
        ],
        evalIntro: 'Unit tests with FakeScanner and FailingLLM check result collection, failure preservation, and repair/review attachment. The evaluation script defines five vulnerable-code repair prompts.',
        metric: null,
        evaluations: [
          ['Verified scope', 'The README, wrappers, Finding model, and agent tests support the described structure and failure boundary.'],
          ['Not measured', 'I found no baseline comparison for the five cases or production latency results from running the real scanners.']
        ],
        choices: [
          ['Common Finding contract', 'Normalize at the input boundary rather than interpret raw scanner formats in each downstream step. Adding a scanner still requires its own parser, and normalization does not establish detection quality.'],
          ['Safe boundary', 'The MVP returns suggestions and review text. It does not apply patches, run in a sandbox, or verify by rescanning. It is not an autonomous security repair service.']
        ],
        list: { problem: 'Heterogeneous scanner output complicated reporting', contribution: 'Built wrappers and a common Finding contract', result: 'Three wrappers and five evaluation fixtures; no measured quality gain' },
        facts: [['Team', 'Repository-backed MVP'], ['Status', 'Fixture-tested'], ['Scope', 'No patch application or rescan']]
      },
      folio: {
        purpose: 'A team prototype that analyzes PDF or image portfolios and suggests improvements for students and junior developers.',
        problem: 'PDF and image extraction need different processing, which can leak file-specific branches into analysis. Combining several LLM analyses can also create long waits.',
        contribution: 'By my account, I worked on the AI server/backend in a team project, including document ingestion, prompts, response models, and API integration. Independent evidence of individual contribution is still limited.',
        method: 'pdfplumber handles PDFs and EasyOCR handles images. Both are converted into shared text-and-coordinate structures. After the core analysis, three detail requests run through ThreadPoolExecutor(max_workers=3). Pydantic models constrain response fields, but do not verify factual accuracy.',
        flow: ['PDF / image', 'Text + coordinates', 'Shared blocks', 'LLM structuring', 'Analysis requests', 'API response'],
        builds: [
          ['Normalized input', 'File-specific extraction stays at the parsing boundary, so structuring receives a common page/block representation.'],
          ['Response contract', 'Pydantic parsing constrains response fields and types. It does not establish factual accuracy or source support.'],
          ['Concurrent detail analysis', 'The code executes company recommendations, portfolio review, and roadmap requests with three workers after core consulting.']
        ],
        evalIntro: 'The repository contains concurrent analysis code and timing-log points. I have omitted response-time and token figures shown on an earlier version because their raw records and matched conditions are unavailable.',
        evaluations: [
          ['Verified implementation', 'ai_server/engines/pipeline.py shows extraction→structuring→consulting and the concurrent detail-analysis calls.'],
          ['Interpretation', 'I found no before/after record under matched input, model, and run conditions, so this case does not claim lower latency or better analysis quality.']
        ],
        choices: [
          ['Shared input contract', 'Keep PDF and image extraction separate, then standardize the representation passed to LLM analysis. OCR and layout errors still propagate.'],
          ['Concurrency boundary', 'Concurrent detail calls are implemented, but code alone cannot establish user-facing latency or quality gains.']
        ],
        list: { problem: 'PDF/image input differences and waiting on multiple analyses', contribution: 'Connected a shared input contract to analysis responses and APIs', result: 'Code confirms normalized input and three concurrent detail calls' },
        facts: [['Team', 'Team project'], ['Status', 'Team prototype'], ['Scope', 'No quality-gain metric claimed']]
      }
    }
  };
  const t = copy[lang];
  const data = cases[lang];
  const app = document.getElementById('app');
  const getView = () => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const projectId = hash.startsWith('project-') ? hash.slice(8).split('/')[0] : '';
    return base[projectId] ? `project-${projectId}` : 'home';
  };
  const languageSwitch = () => {
    const locationHash = window.location.hash || '#main';
    return `<div class="lang-switch" aria-label="${english ? 'Language' : '언어'}"><a href="./generated-page.html${locationHash}" lang="ko" ${!english ? 'aria-current="page"' : ''}>KO</a><span class="separator" aria-hidden="true">/</span><a href="./en.html${locationHash}" lang="en" ${english ? 'aria-current="page"' : ''}>EN</a></div>`;
  };
  const header = () => `<header class="site-header"><div class="shell header-inner"><a class="brand" href="./${page}#main" aria-label="${english ? 'Junmin Jang home' : '장준민 홈'}">JANGJUNMIN<span>./</span></a><div class="header-actions"><nav class="primary-nav" aria-label="${english ? 'Main navigation' : '주요 메뉴'}"><a href="./${page}#projects">${t.nav.work}</a><a href="./${page}#stack">${t.nav.stack}</a><a href="./${page}#contact">${t.nav.contact}</a></nav>${languageSwitch()}</div></div></header>`;
  const links = `<a href="mailto:wkdwnsals0413@gmail.com">${t.mail}</a><a href="https://github.com/wkd09" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://github.com/wkd09/blog" target="_blank" rel="noopener noreferrer">${t.blog} ↗</a><a href="https://www.linkedin.com/in/junmin09/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`;
  const workRow = (id, index) => {
    const p = base[id], d = data[id];
    return `<a class="work-row" href="./${page}#project-${id}"><div class="project-name"><span class="order">0${index + 1} / ${p.kind}</span><h3>${p.name}</h3><span class="type">${d.purpose}</span></div><div class="problem"><span class="cell-label">${t.labels.problem}</span><span class="cell-text">${d.list.problem}</span></div><div class="contribution"><span class="cell-label">${t.labels.contribution}</span><span class="cell-text">${d.list.contribution}</span></div><div class="verify"><span class="cell-label">${t.labels.result}</span><span class="cell-text evidence">${d.list.result}</span><span class="status">${t.labels.status}: ${p.status[lang]}</span></div><span class="arrow" aria-hidden="true">↗</span></a>`;
  };
  const home = () => `<main id="main" tabindex="-1"><section class="hero"><div class="shell hero-inner"><p class="eyebrow">${t.heroKicker}</p><h1 aria-label="AI Engineer">${t.heroTitle}</h1><p class="lead">${t.heroLead}</p><p class="support">${t.heroSupport}</p><div class="action-row"><a class="button-link" href="#projects">${t.heroAction} ↗</a><a class="button-link secondary" href="https://github.com/wkd09" target="_blank" rel="noopener noreferrer">${t.heroSource} ↗</a></div></div></section><div class="signal-strip shell" aria-label="Engineering focus"><span>AI SYSTEMS</span><span>AGENT ROUTING</span><span>LLM EVALUATION</span><span>BACKEND API</span></div>
    <section class="section shell" id="projects" aria-labelledby="projects-heading"><div class="section-heading"><div><p class="eyebrow">${t.workEyebrow}</p><h2 id="projects-heading">${t.workTitle}</h2></div><p>${t.workIntro}</p></div><div class="work-list">${['gotion', 'defapi', 'folio'].map(workRow).join('')}</div><p class="scope-note">${t.scopeNote}</p></section>
    <section class="section shell" id="stack" aria-labelledby="stack-heading"><div class="section-heading stack-section-heading"><div><p class="eyebrow">${t.stackEyebrow}</p><h2 id="stack-heading">${t.stackTitle}</h2></div></div><div class="stack-list">${t.stack.map(([group,tools]) => `<div class="stack-item"><h3>${group}</h3><p>${tools}</p></div>`).join('')}</div></section>
    <section class="section shell" id="contact" aria-labelledby="contact-heading"><div class="contact-box"><div><p class="eyebrow">${t.contactEyebrow}</p><h2 id="contact-heading">${t.contactTitle}</h2><p>${t.contactBody}</p><div class="contact-links">${links}</div></div></div></section></main>`;
  const detail = id => {
    const p = base[id], d = data[id];
    const sections = ['overview','contribution','build','evaluation','tradeoffs'];
    const heading = (i) => `<div class="detail-heading"><p class="eyebrow">0${i + 1} / ${t.detailNav[i]}</p><h2 id="${sections[i]}-heading">${t.detailHeaders[i]}</h2></div>`;
    return `<main id="main" class="shell detail" tabindex="-1"><a class="back-link" href="./${page}#projects">${t.back}</a><article><header class="detail-header"><p class="eyebrow">${t.detailEyebrow} / ${p.kind}</p><h1>${p.name}</h1><p class="lede">${d.purpose}</p><div class="detail-meta"><span>${p.status[lang]}</span>${d.facts.map(([key,value]) => `<span>${key}: ${value}</span>`).join('')}</div></header><nav class="detail-nav" aria-label="${english ? 'Case study sections' : '프로젝트 상세 목차'}">${sections.map((section,i) => `<a href="#project-${id}/${section}">${t.detailNav[i]}</a>`).join('')}</nav>
    <section class="detail-section" id="overview" aria-labelledby="overview-heading">${heading(0)}<div class="detail-content"><p>${d.purpose}</p><p><strong>${t.labels.problem}.</strong> ${d.problem}</p></div></section>
    <section class="detail-section" id="contribution" aria-labelledby="contribution-heading">${heading(1)}<div class="detail-content"><p>${d.contribution}</p></div></section>
    <section class="detail-section" id="build" aria-labelledby="build-heading">${heading(2)}<div class="detail-content"><p>${d.method}</p><div class="flow" aria-label="${english ? 'System data flow' : '시스템 데이터 흐름'}">${d.flow.map((step,i) => `${i ? '<b aria-hidden="true">→</b>' : ''}<span>${step}</span>`).join('')}</div><div class="build-list" style="margin-top:25px">${d.builds.map(([title,body],i) => `<div class="build-item"><span class="label">0${i+1} / ${english ? 'Implementation' : '구현'}</span><div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}</div></div></section>
    <section class="detail-section" id="evaluation" aria-labelledby="evaluation-heading">${heading(3)}<div class="detail-content"><p>${d.evalIntro}</p>${d.metric ? `<div class="metric-block"><strong>${d.metric}</strong><p>${d.metricLabel}</p></div>` : ''}${d.metricRows ? `<div class="metric-table-wrap" role="region" aria-label="${english ? 'Evaluation comparison table' : '평가 결과 비교 표'}" tabindex="0"><table class="metric-table"><thead><tr>${t.tableHeaders.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${d.metricRows.map(([metric,before,after,change]) => `<tr><th scope="row">${metric}</th><td>${before}</td><td>${after}</td><td>${change}</td></tr>`).join('')}</tbody></table></div><p class="table-scroll-hint">${t.tableScrollHint}</p>` : ''}<div class="evaluation-list">${d.evaluations.map(([label,body]) => `<div class="evaluation-item"><span class="label">${label}</span><p>${body}</p></div>`).join('')}</div><div class="source-links">${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer">${t.repoLabel}</a>` : ''}<a href="${p.evidence}" ${p.evidence.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${id === 'gotion' ? t.summaryLabel : t.evidenceLabel}</a></div></div></section>
    <section class="detail-section" id="tradeoffs" aria-labelledby="tradeoffs-heading">${heading(4)}<div class="detail-content"><div class="trade-list">${d.choices.map(([title,body]) => `<div class="trade-item"><span class="label">${english ? 'Decision / limit' : '판단 / 한계'}</span><div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}</div></div></section></article><a class="back-link" href="./${page}#projects">${t.back}</a></main>`;
  };
  let currentView = null;
  function moveToHash(project) {
    if (project) {
      const detailSection = window.location.hash.split('/')[1];
      if (detailSection) requestAnimationFrame(() => document.getElementById(detailSection)?.scrollIntoView({ behavior: 'instant', block: 'start' }));
      else window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (window.location.hash && window.location.hash !== '#main') {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  function render() {
    const view = getView();
    const project = view.startsWith('project-') ? view.slice(8) : null;
    document.querySelector('.skip-link').href = project ? `#project-${project}/overview` : '#main';
    if (currentView === view && app.hasChildNodes()) {
      const locationHash = window.location.hash || '#main';
      const koLink = app.querySelector('.lang-switch a[lang="ko"]');
      const enLink = app.querySelector('.lang-switch a[lang="en"]');
      if (koLink) koLink.href = `./generated-page.html${locationHash}`;
      if (enLink) enLink.href = `./en.html${locationHash}`;
      moveToHash(project);
      return;
    }
    currentView = view;
    app.innerHTML = header() + (project ? detail(project) : home()) + `<footer class="shell footer"><span>© 2026 JANGJUNMIN</span><span>${t.footer}</span></footer>`;
    document.title = project ? `${base[project].name} — ${english ? 'Junmin Jang' : '장준민'}` : (english ? 'Junmin Jang — AI Engineering Portfolio' : '장준민 — AI 엔지니어링 포트폴리오');
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = project ? `${base[project].name}: ${data[project].purpose}` : t.metaDescription;
    moveToHash(project);
  }
  document.querySelector('.skip-link').addEventListener('click', event => {
    const hash = document.querySelector('.skip-link').getAttribute('href');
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
  window.addEventListener('hashchange', render);
  render();
})();
