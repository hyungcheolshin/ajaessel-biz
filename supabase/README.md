# Supabase – 상담(consultations) 테이블

## 생성 스크립트 실행 방법

### 1) Supabase CLI로 로컬/리모트 적용

```bash
# Supabase CLI 설치 후 로그인
npx supabase login

# 프로젝트 링크 (이미 연결된 경우 생략)
npx supabase link --project-ref <your-project-ref>

# 마이그레이션 적용
npx supabase db push
```

또는 **특정 마이그레이션만** SQL로 실행:

```bash
npx supabase db execute -f supabase/migrations/20260204000000_create_consultations.sql
```

### 2) Supabase 대시보드에서 직접 실행

1. [Supabase Dashboard](https://supabase.com/dashboard) → 프로젝트 선택
2. **SQL Editor** 메뉴 이동
3. `supabase/migrations/20260204000000_create_consultations.sql` 파일 내용 전체 복사 후 실행(Run)

### 3) Cursor Supabase MCP 사용

Supabase MCP가 연결되어 있으면 `apply_migration` 도구로 동일한 SQL을 적용할 수 있습니다.

---

## 테이블 구조: `public.consultations`

| 컬럼        | 타입        | 설명                    |
|------------|-------------|-------------------------|
| id         | uuid        | PK, 자동 생성           |
| name       | text        | 이름/담당자 (필수)      |
| company    | text        | 회사/조직명             |
| email      | text        | 이메일 (필수)           |
| phone      | text        | 연락처                  |
| service    | text        | 관심 서비스 (poc/ai/cloud/dev/ops/total) |
| message    | text        | 문의 내용               |
| inquiry_type | text      | consultation \| poc     |
| created_at | timestamptz | 등록 일시               |

- **RLS**: 활성화. INSERT는 anon/authenticated 허용, SELECT/UPDATE/DELETE는 authenticated만 허용.
