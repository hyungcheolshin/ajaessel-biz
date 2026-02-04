export default function DifferentiationSection() {
  const points = [
    {
      title: "프로젝트를 넘기지 않습니다",
      description: "설계부터 운영까지 한 사람이 책임집니다.",
    },
    {
      title: "설명만 하는 컨설턴트가 아닙니다",
      description: "실제로 구축하고 운영하는 실무진입니다.",
    },
    {
      title: "구축하고 사라지지 않고, 운영까지 책임집니다",
      description: "장기 파트너십으로 지속적인 지원을 제공합니다.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-violet-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            왜 1인기업인가요?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            프로젝트를 넘기지 않고, 설명만 하는 컨설턴트도 아닙니다. 설계부터 운영까지 한 사람이 책임집니다.
          </p>
        </div>

        {/* 차별화 포인트 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {points.map((point, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-900/90 via-violet-950/30 to-zinc-900/90 border border-violet-500/30 rounded-2xl p-6 hover:border-violet-500/60 hover:shadow-lg hover:shadow-violet-500/20 transition-all backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {point.title}
              </h3>
              <p className="text-gray-300">{point.description}</p>
            </div>
          ))}
        </div>

        {/* 중앙 강조 문장 */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-zinc-900/90 via-violet-950/40 to-zinc-900/90 border border-violet-500/50 rounded-2xl p-8 max-w-3xl mx-auto backdrop-blur-sm shadow-2xl shadow-violet-500/20">
            <p className="text-2xl md:text-3xl text-white leading-relaxed">
              제가 설계한 시스템은
              <br />
              <span className="font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                제가 직접 운영합니다.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
