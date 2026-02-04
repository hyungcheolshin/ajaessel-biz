import Image from "next/image";

export default function FounderSection() {
  const expertise = [
    "클라우드 아키텍처 설계 및 MSP 경험",
    "Kubernetes · DevOps · 운영 자동화",
    "생성형 AI / RAG 기반 시스템 구축",
    "공공기관·기업 실무 중심 프로젝트 다수",
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black via-amber-950/20 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* 대표 사진 영역 */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-amber-500/30 shadow-2xl shadow-amber-500/40 ring-2 ring-amber-500/20">
              <Image
                src="/img/myphoto.png"
                alt="대표 프로필"
                fill
                className="object-cover object-top"
                sizes="256px"
                priority
              />
            </div>
          </div>

          {/* 텍스트 영역 */}
          <div className="md:col-span-8 space-y-6">
            {/* 대표 타이틀 */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                AI · 클라우드 · DevOps 전문가
              </h2>
              <p className="text-lg text-gray-300">
                대표 직접 수행, 단일 책임 구조
              </p>
            </div>

            {/* 전문 영역 Bullet 리스트 */}
            <ul className="space-y-3">
              {expertise.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">•</span>
                  <span className="text-gray-200 text-lg">{item}</span>
                </li>
              ))}
            </ul>

            {/* 철학/메시지 인용 블럭 */}
            <div className="bg-gradient-to-br from-zinc-900/90 via-amber-950/40 to-zinc-900/90 border-l-4 border-amber-500 rounded-r-2xl p-6 mt-8 backdrop-blur-sm shadow-xl shadow-amber-500/10">
              <blockquote className="text-lg md:text-xl text-white italic leading-relaxed">
                "기술은 결국 사람을 편하게 하기 위해 존재합니다.
                <br />
                저는 그 기술을 <span className="font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">현실에서 작동하게 만드는 역할</span>을 합니다."
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
