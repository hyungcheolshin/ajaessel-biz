import Link from "next/link";
import Image from "next/image";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80";

export default function HeroSection() {
  return (
    <section className="min-h-[60vh] flex items-center py-16 px-4 md:px-6 bg-gradient-to-b from-black via-black to-zinc-900/50">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 텍스트 영역 */}
          <div className="lg:col-span-7 space-y-6">
            {/* 상단 레이블 */}
            <div className="text-sm uppercase tracking-widest text-purple-400 font-semibold">
              AI · Cloud · Dev · Ops 토탈 서비스
            </div>

            {/* 메인 헤드라인 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              <span className="block">대표가 직접 수행하는</span>
              <span className="block">AI · 클라우드 · 개발 · 운영</span>
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                토탈 IT 서비스
              </span>
            </h1>

            {/* 서브 카피 */}
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              기획부터 구축, 운영까지 외주가 아닌 기술 파트너로 끝까지 책임집니다.
            </p>

            {/* 대상 그룹 리스트 */}
            <ul className="space-y-3 text-gray-200">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">✔</span>
                <span>AI 도입이 막막한 조직</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">✔</span>
                <span>클라우드 전환이 필요한 기업</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-1">✔</span>
                <span>구축 이후 운영이 불안한 환경</span>
              </li>
            </ul>

            {/* CTA 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/consultation"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-purple-500/50 text-center"
              >
                무료 상담 요청
              </Link>
              <Link
                href="/consultation?type=poc"
                className="px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-white border border-zinc-700 font-semibold rounded-lg transition-all text-center"
              >
                PoC 문의하기
              </Link>
            </div>
          </div>

          {/* 비주얼 영역 */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-br from-zinc-900/80 to-zinc-800/60 border border-zinc-800/60 rounded-2xl overflow-hidden h-full min-h-[300px] flex items-center justify-center backdrop-blur-sm shadow-2xl">
              <Image
                src={HERO_IMAGE_URL}
                alt="AI · Cloud · Architecture - 데이터와 기술 인프라"
                fill
                className="object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 rounded-2xl" />
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <span className="text-gray-200 text-sm font-medium drop-shadow-lg">
                  AI · Cloud · Architecture
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
