# 랜딩페이지 전체 레이아웃 개요

본 문서는 **AI · 클라우드 · 개발 · 운영 토탈서비스 1인기업 랜딩페이지**의 전체 구조와 공통 UI 가이드를 정의한 것입니다.

## 1. 공통 레이아웃

- 최대 폭: `max-width ≒ 1200px (max-w-5xl ~ max-w-6xl)`
- 정렬: 메인 콘텐츠는 항상 중앙 정렬
- 패딩
  - 데스크탑: 좌우 `px-6`, 상하 `py-16` 기준
  - 모바일: 좌우 `px-4`, 상하 `py-10` 기준
- 섹션 간 간격: `py-16` (모바일에서는 `py-12` 정도로 축소 가능)

## 2. 컬러/톤 가이드 (예시)

- 기본 배경: 딥 네이비 또는 다크 블루 (`#0F172A` 인근)
- 텍스트 색상
  - 본문: 밝은 회색 또는 아이보리 (`text-slate-50` 계열)
  - 보조: 중간 톤 회색 (`text-slate-300` 계열)
- 포인트 색상
  - 블루 계열 (`#2563EB`) 또는 라임 (`#A3E635`)
- 카드/블럭
  - 배경: `bg-slate-900/60`
  - 테두리: `border border-slate-700/60`
  - 모서리: `rounded-2xl`

## 3. 반응형 그리드 기준

- Desktop: 12-column grid 기준 디자인 (실제 구현은 `grid-cols-12` 활용)
- Tablet: 6-column
- Mobile: 1-column 기본

## 4. 섹션 구성 순서

1. Hero Section
2. Problem Section (공감 영역)
3. Value Proposition Section (해결 방법/일하는 방식)
4. Service Section (제공 서비스)
5. Process Section (수행 프로세스)
6. Differentiation Section (차별화 포인트)
7. Founder Section (대표 소개)
8. Use Case Section (활용 시나리오)
9. Partnership Section (협업/운영 방식)
10. CTA Section (최종 전환)
11. Footer

각 섹션별 상세 가이드는 개별 markdown 파일에 정리되어 있음.
