# 프론트엔드 상태관리 및 UI 구성을 위한 리뷰 요약

- 기술 스택: React + TypeScript, Context API + useReducer 기반 상태 관리
- 글로벌 상태 모델: Seat[] (id, label, status, price), isLoading, error, user 등 확장 가능
- 동작 흐름: TOGGLE_SEAT, SET_SEATS, CLEAR_SELECTION, SET_LOADING, SET_ERROR
- UI 구성: SeatMap, CheckoutPanel, App 루트
- 파일 구성: SeatBookingContext.tsx, SeatMap.tsx, CheckoutPanel.tsx, App.tsx, axios 기반 API 클라이언트
- 장점: 경량화된 상태 관리로 빠른 MVP에 적합, 프론트-백 엔드 간 컨트롤 가능한 모델 제공
- 개선 제안: SeatStatus 열거형의 프론트-백 간 매핑 불일치 해결 필요, 보안/인증에 대한 초기 고려 필요, 비동기 데이터 페칭 도구 도입 고려(React Query 등)

## 운영 제안
- API 연동 시 에러/로딩 상태의 사용자 피드백 강화
- 접근성/키보드 네비게이션 강화
- 테스트: 컴포넌트 및 훅에 대한 테스트 작성 권장
