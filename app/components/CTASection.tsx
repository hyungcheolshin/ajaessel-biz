import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-black to-zinc-950">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/80 border border-zinc-800/60 rounded-2xl p-8 md:p-12 text-center backdrop-blur-sm shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            지금 상황에 맞는지 먼저 물어보세요
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            무작정 계약을 권하지 않습니다. 적합한 경우에만 진행합니다.
          </p>

          {/* CTA 버튼 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
      </div>
    </section>
  );
}
