export default function PartnershipSection() {
  const points = [
    "단기 구축보다 장기 파트너십 중심",
    "월 운영 기반 계약으로 안정적인 지원",
    "정기 리포트 및 투명한 커뮤니케이션",
    "기술을 숨기지 않고, 함께 이해하고 공유하는 협업 방식",
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-slate-900/50 to-black">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            협업 및 운영 방식
          </h2>
          <p className="text-lg text-gray-300">
            단기 구축 프로젝트보다는 장기 파트너십을 지향합니다. 월 운영 기반으로 안정적인 서비스를 함께 만들어갑니다.
          </p>
        </div>

        {/* 포인트 리스트 */}
        <div className="space-y-4">
          {points.map((point, index) => (
            <div key={index} className="flex items-start gap-3 bg-gradient-to-r from-zinc-900/50 to-transparent p-4 rounded-lg border-l-2 border-slate-600/50">
              <span className="text-slate-400 mt-1 text-xl">↗</span>
              <span className="text-gray-200 text-lg">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
