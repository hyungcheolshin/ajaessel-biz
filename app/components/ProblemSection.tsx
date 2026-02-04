export default function ProblemSection() {
  const problems = [
    {
      icon: "❗",
      title: "무엇부터 해야 할지 모르겠다",
      description: "AI를 도입하라고는 하는데, 구체적인 시작점이 막막합니다.",
    },
    {
      icon: "😵",
      title: "운영은 아무도 책임지지 않는다",
      description: "클라우드는 구축했지만, 실제 운영과 장애 대응은 불분명합니다.",
    },
    {
      icon: "🤔",
      title: "수정·확장은 매번 어렵다",
      description: "개발은 외주로 끝났고, 이후 수정이나 기능 확장이 어렵습니다.",
    },
    {
      icon: "⚠️",
      title: "누가 책임지는지 애매하다",
      description: "장애가 나면 누가 책임지고 해결해야 하는지 불분명합니다.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-red-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            이런 고민을 하고 계시지 않나요?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            많은 기업과 기관이 AI·클라우드·시스템을 도입했지만, 실제로는 운영과 책임이 불분명한 경우가 많습니다.
          </p>
        </div>

        {/* 문제 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-900/90 via-red-950/30 to-zinc-900/90 border border-orange-500/30 rounded-2xl p-6 hover:border-orange-500/60 hover:shadow-lg hover:shadow-orange-500/20 transition-all backdrop-blur-sm"
            >
              <div className="text-3xl mb-3">{problem.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-300">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* 인용구 */}
        <div className="text-center">
          <blockquote className="text-xl md:text-2xl text-gray-300 italic border-l-4 border-orange-500 pl-6 max-w-3xl mx-auto">
            "누가 설계했고, 누가 운영하고, 누가 끝까지 책임지는지는 불분명합니다."
          </blockquote>
        </div>
      </div>
    </section>
  );
}
