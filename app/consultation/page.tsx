"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getSupabaseClient } from "@/app/lib/supabase";

function ConsultationForm() {
  const searchParams = useSearchParams();
  const isPoc = searchParams.get("type") === "poc";

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (isPoc) {
      setFormData((prev) => ({ ...prev, service: "poc", message: "PoC(사전 검증) 문의입니다." }));
    }
  }, [isPoc]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = getSupabaseClient();
      const { error: insertError } = await supabase.from("consultations").insert({
      name: formData.name.trim(),
      company: formData.company.trim() || null,
      email: formData.email.trim(),
      phone: formData.phone.trim() || null,
      service: formData.service || null,
        message: formData.message.trim() || null,
        inquiry_type: isPoc ? "poc" : "consultation",
      });

      setLoading(false);

      if (insertError) {
        setError(insertError.message || "저장에 실패했습니다. 다시 시도해 주세요.");
        return;
      }

      setSubmitted(true);
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : "저장에 실패했습니다. 다시 시도해 주세요.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto py-16 px-4 md:px-6">
        {/* 뒤로가기 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12"
        >
          <span>←</span>
          <span>홈으로</span>
        </Link>

        {!submitted ? (
          <>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {isPoc ? "PoC 문의하기" : "무료 상담 요청"}
            </h1>
            <p className="text-gray-300 mb-10">
              {isPoc
                ? "PoC(사전 검증)가 필요하시면 아래 양식을 작성해 주세요."
                : "아래 양식을 작성해 주시면 빠르게 연락드리겠습니다."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  이름 / 담당자 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="홍길동"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                  회사 / 조직명
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="(주)회사명"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  이메일 <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="contact@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  연락처
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="010-0000-0000"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                  관심 서비스
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">선택해 주세요</option>
                  <option value="poc">PoC (사전 검증)</option>
                  <option value="ai">AI · AX 서비스</option>
                  <option value="cloud">Cloud · MSP 서비스</option>
                  <option value="dev">Development</option>
                  <option value="ops">Operations (운영)</option>
                  <option value="total">전체 토탈 상담</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  문의 내용
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="현재 고민이 되는 점이나 원하시는 지원 범위를 간단히 적어 주세요."
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm py-2">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all shadow-lg shadow-purple-500/50"
              >
                {loading ? "보내는 중..." : "상담 요청 보내기"}
              </button>
            </form>
          </>
        ) : (
          <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/80 border border-zinc-700 rounded-2xl p-8 md:p-12 text-center">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-white mb-4">
              상담 요청이 접수되었습니다
            </h2>
            <p className="text-gray-300 mb-8">
              입력해 주신 연락처로 빠르게 연락드리겠습니다.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all"
            >
              홈으로 돌아가기
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function ConsultationPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-black text-white">
          <div className="max-w-2xl mx-auto py-16 px-4 md:px-6">
            <div className="text-center py-20">
              <p className="text-gray-400">로딩 중...</p>
            </div>
          </div>
        </main>
      }
    >
      <ConsultationForm />
    </Suspense>
  );
}
