export default function ServiceSection() {
  const services = [
    {
      icon: "🤖",
      title: "AI · AX 서비스",
      description: "사내 문서를 기반으로 한 AI 챗봇과 업무 자동화 AI를 제공합니다.",
      items: [
        "사내 문서 기반 AI 챗봇 (RAG)",
        "내부 지식 검색 · 요약 · 질의응답",
        "업무 자동화 AI 에이전트",
        "공공/기업 내부망 환경 대응",
      ],
    },
    {
      icon: "☁️",
      title: "Cloud · MSP 서비스",
      description: "클라우드 아키텍처 설계부터 운영까지 제공합니다.",
      items: [
        "클라우드 아키텍처 설계",
        "온프레미스 → 클라우드 전환",
        "Kubernetes / VM / 스토리지 구성",
        "비용 최적화(FinOps) 및 보안 설계",
      ],
    },
    {
      icon: "💻",
      title: "Development",
      description: "AI 연계 웹 서비스부터 내부 시스템까지 개발합니다.",
      items: [
        "AI 연계 웹 서비스",
        "관리자 페이지 / 내부 시스템",
        "API · 백엔드 개발",
        "PoC / MVP 중심 실용 개발",
      ],
    },
    {
      icon: "🛠️",
      title: "Operations (운영)",
      description: "서버와 클라우드 운영을 대행하여 안정적인 서비스를 제공합니다.",
      items: [
        "서버 · 클라우드 운영 대행",
        "모니터링 · 백업 · 보안",
        "장애 대응 및 운영 리포트",
        "월 단위 운영 계약",
      ],
    },
  ];

  const serviceColors = [
    { border: "border-blue-500/30", hover: "hover:border-blue-500/60", shadow: "hover:shadow-blue-500/20", bullet: "text-blue-400" },
    { border: "border-indigo-500/30", hover: "hover:border-indigo-500/60", shadow: "hover:shadow-indigo-500/20", bullet: "text-indigo-400" },
    { border: "border-violet-500/30", hover: "hover:border-violet-500/60", shadow: "hover:shadow-violet-500/20", bullet: "text-violet-400" },
    { border: "border-purple-500/30", hover: "hover:border-purple-500/60", shadow: "hover:shadow-purple-500/20", bullet: "text-purple-400" },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-blue-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            제공 서비스
          </h2>
          <p className="text-lg text-gray-300">
            AI · Cloud · Development · Operations 네 가지 축을 토탈로 제공합니다
          </p>
        </div>

        {/* 서비스 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const colors = serviceColors[index % serviceColors.length];
            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-zinc-900/90 via-blue-950/30 to-zinc-900/90 border ${colors.border} rounded-2xl p-6 flex flex-col ${colors.hover} ${colors.shadow} transition-all backdrop-blur-sm`}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-4">{service.description}</p>
                <ul className="space-y-2 mt-auto">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-gray-200">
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
