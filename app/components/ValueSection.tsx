export default function ValueSection() {
  const values = [
    "대표가 직접 상담·설계·구축·운영까지 수행",
    "외주·하청 없이 단일 책임 구조 유지",
    "\"되는 이야기\"가 아닌 현실적인 설계와 제안",
    "구축보다 중요한 운영을 전제로 시스템 설계",
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-cyan-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-4xl space-y-8">
          {/* 섹션 타이틀 */}
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            저는 이렇게 일합니다
          </h2>

          {/* 간단 설명 */}
          <p className="text-lg text-gray-300 leading-relaxed">
            대표가 직접 상담, 설계, 구축, 운영까지 전 과정을 수행합니다. 외주/하청 없이 단일 책임 구조로 진행합니다.
          </p>

          {/* 체크리스트 */}
          <ul className="space-y-4">
            {values.map((value, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1 text-xl">✔</span>
                <span className="text-gray-200 text-lg">{value}</span>
              </li>
            ))}
          </ul>

          {/* 강조 블럭 */}
          <div className="bg-gradient-to-br from-zinc-900/90 via-cyan-950/40 to-zinc-900/90 border-l-4 border-cyan-500 rounded-r-2xl p-8 mt-8 backdrop-blur-sm shadow-xl shadow-cyan-500/10">
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              혼자라서 불안한 게 아니라,
              <br />
              <span className="font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                혼자라서 책임이 분명합니다.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
