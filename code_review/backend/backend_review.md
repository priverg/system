# 백엔드 코드베이스에 대한 리뷰 요약

- 기술 스택: Java 17 + Spring Boot 3.x (H2 인메모리 DB, Docker 구성 예시)
- 아키텍처: Clean Architecture 관점에서 도메인 엔티티, 레포지토리, 도메인 서비스, 어플리케이션 서비스의 명확한 분리
- 데이터 모델: Seat, User, Booking 엔티티 및 연관 관계, 남은 도메인 서비스/레포지토리 구성 확인
- 엔드포인트 설계: SeatController, UserController, BookingController 포함, CRUD + 비즈니스 로직 엔드포인트 구성
- 예외/에러 처리: GlobalExceptionHandler를 통한 기본 에러 매핑 구현
- 보안: 현재 보안 수준은 미흡. 인증/인가 및 보안 로직이 미포함
- 테스트: 테스트 코드 및 커버리지 정보 없음
- 운영/배포: Dockerfile 제공, Maven 설정, JPA ddl-auto=update

## 개선 제안
- Spring Security + JWT 도입으로 엔드포인트 보호 및 인증/인가 체계 구축
- 테스트 커버리지 증가 (단위/통합)
- 프로덕션 DB로의 마이그레이션 전략 수립 (PostgreSQL 등)
- 감사 로그/ 로깅 강화 및 모니터링 포인트 추가
- 데이터 보존/파기 정책을 코드와 정책에 반영
- 공연법/표시광고법 대비를 위한 정책/가이드 문서의 시스템 반영
