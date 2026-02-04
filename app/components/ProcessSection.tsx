export default function ProcessSection() {
  const steps = [
    {
      number: "1",
      title: "상담 및 진단",
      description: [
        "현재 시스템 및 업무 흐름 분석",
        "문제점 및 개선 포인트 도출",
        "AI·클라우드·자동화 적용 가능성 확인",
      ],
    },
    {
      number: "2",
      title: "PoC (사전 검증)",
      description: [
        "짧은 기간 내 실제 동작 결과 제공",
        "\"이게 된다\"를 먼저 보여주는 단계",
        "본사업 전환 전, 리스크 최소화",
      ],
    },
    {
      number: "3",
      title: "구축",
      description: [
        "AI 시스템, 클라우드 인프라, 관리 화면 구축",
        "보안 설정 및 기본 모니터링 구조 포함",
        "운영을 고려한 문서화 진행",
      ],
    },
    {
      number: "4",
      title: "운영 전환",
      description: [
        "월 단위 운영 계약 체결",
        "장애 대응 및 안정화 작업",
        "정기 리포트 및 개선 제안",
      ],
    },
    {
      number: "5",
      title: "고도화",
      description: [
        "업무 자동화 확대",
        "AI 기능/범위 확장",
        "조직 전반으로 서비스 확산",
      ],
    },
  ];

  const stepColors = [
    { gradient: "from-emerald-600 to-green-600", shadow: "shadow-emerald-500/50", border: "border-emerald-500/30", hover: "hover:border-emerald-500/60" },
    { gradient: "from-teal-600 to-cyan-600", shadow: "shadow-teal-500/50", border: "border-teal-500/30", hover: "hover:border-teal-500/60" },
    { gradient: "from-green-600 to-emerald-600", shadow: "shadow-green-500/50", border: "border-green-500/30", hover: "hover:border-green-500/60" },
    { gradient: "from-lime-600 to-green-600", shadow: "shadow-lime-500/50", border: "border-lime-500/30", hover: "hover:border-lime-500/60" },
    { gradient: "from-emerald-500 to-teal-600", shadow: "shadow-emerald-500/50", border: "border-emerald-500/30", hover: "hover:border-emerald-500/60" },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-emerald-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            수행 프로세스
          </h2>
          <p className="text-lg text-gray-300">
            명확한 5단계 프로세스로 진행됩니다
          </p>
        </div>

        {/* 프로세스 스텝 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => {
            const colors = stepColors[index % stepColors.length];
            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-zinc-900/90 via-emerald-950/30 to-zinc-900/90 border ${colors.border} rounded-2xl p-6 flex flex-col ${colors.hover} hover:shadow-lg transition-all backdrop-blur-sm`}
              >
                {/* Step 번호 뱃지 */}
                <div className={`w-12 h-12 bg-gradient-to-br ${colors.gradient} rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg ${colors.shadow}`}>
                  {step.number}
                </div>

                {/* Step 제목 */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>

                {/* 간단 설명 */}
                <ul className="space-y-2 mt-auto">
                  {step.description.map((desc, descIndex) => (
                    <li key={descIndex} className="text-sm text-gray-300">
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
