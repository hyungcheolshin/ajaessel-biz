-- ============================================================
-- 상담 요청(consultations) 테이블 생성 스크립트
-- consultation 페이지 폼 데이터 저장용
-- ============================================================

-- 테이블 생성
CREATE TABLE IF NOT EXISTS public.consultations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  company       text,
  email         text NOT NULL,
  phone         text,
  service       text,
  message       text,
  inquiry_type  text DEFAULT 'consultation',  -- 'consultation' | 'poc'
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- 인덱스: 최신순 조회
CREATE INDEX IF NOT EXISTS idx_consultations_created_at
  ON public.consultations (created_at DESC);

-- 인덱스: 이메일 검색
CREATE INDEX IF NOT EXISTS idx_consultations_email
  ON public.consultations (email);

-- RLS(Row Level Security) 활성화
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

-- 정책: 누구나 상담 요청 INSERT 가능 (폼 제출용)
CREATE POLICY "Allow public insert for consultation form"
  ON public.consultations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- 정책: 인증된 사용자만 조회 (관리자/대시보드용, 필요시 service_role만 허용하도록 변경)
CREATE POLICY "Allow authenticated read"
  ON public.consultations
  FOR SELECT
  TO authenticated
  USING (true);

-- 정책: 인증된 사용자만 수정/삭제 (관리용)
CREATE POLICY "Allow authenticated update"
  ON public.consultations
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete"
  ON public.consultations
  FOR DELETE
  TO authenticated
  USING (true);

-- 테이블/컬럼 코멘트
COMMENT ON TABLE public.consultations IS '무료 상담 요청 / PoC 문의 폼 제출 데이터';
COMMENT ON COLUMN public.consultations.inquiry_type IS 'consultation: 무료상담, poc: PoC문의';
