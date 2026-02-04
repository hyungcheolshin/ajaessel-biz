export default function UseCaseSection() {
  const useCases = [
    {
      icon: "🏛️",
      title: "공공기관",
      summary: "내부 문서 검색 AI 챗봇 및 시범사업(PoC)",
      scenario: [
        "내부 규정, 지침, 보고서 등을 기반으로 한 AI 질의응답 챗봇 구축",
        "국정원·보안 가이드라인을 고려한 내부망 환경 연계",
        "초기 PoC 후, 전체 부서 확대를 위한 로드맵 제안",
      ],
    },
    {
      icon: "🏢",
      title: "중소기업",
      summary: "업무 자동화 + 클라우드 운영",
      scenario: [
        "반복적인 보고·정리 업무를 AI와 스크립트로 자동화",
        "온프레미스에서 클라우드로의 점진적 이전",
        "인력 부족 상황에서도 안정적인 시스템 운영 대행",
      ],
    },
    {
      icon: "🚀",
      title: "스타트업",
      summary: "MVP + 운영까지 원스톱",
      scenario: [
        "아이디어 단계에서 함께 기능 범위를 정리",
        "MVP를 빠르게 개발하고 클라우드에 배포",
        "운영 자동화 및 모니터링까지 세팅하여 팀이 제품에 집중할 수 있게 지원",
      ],
    },
  ];

  const useCaseColors = [
    { border: "border-teal-500/30", hover: "hover:border-teal-500/60", shadow: "hover:shadow-teal-500/20", summary: "text-teal-400", bullet: "text-teal-400" },
    { border: "border-cyan-500/30", hover: "hover:border-cyan-500/60", shadow: "hover:shadow-cyan-500/20", summary: "text-cyan-400", bullet: "text-cyan-400" },
    { border: "border-sky-500/30", hover: "hover:border-sky-500/60", shadow: "hover:shadow-sky-500/20", summary: "text-sky-400", bullet: "text-sky-400" },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-teal-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            활용 시나리오
          </h2>
          <p className="text-lg text-gray-300">
            다양한 조직 유형에 맞춘 적용 사례
          </p>
        </div>

        {/* Use Case 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => {
            const colors = useCaseColors[index % useCaseColors.length];
            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-zinc-900/90 via-teal-950/30 to-zinc-900/90 border ${colors.border} rounded-2xl p-6 flex flex-col ${colors.hover} ${colors.shadow} transition-all backdrop-blur-sm`}
              >
                <div className="text-4xl mb-4">{useCase.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {useCase.title}
                </h3>
                <p className={`${colors.summary} font-semibold mb-4`}>
                  {useCase.summary}
                </p>
                <ul className="space-y-2 mt-auto">
                  {useCase.scenario.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-300 text-sm flex items-start gap-2">
                      <span className={`${colors.bullet} mt-1`}>•</span>
                      <span>{item}</span>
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
