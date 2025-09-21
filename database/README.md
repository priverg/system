좌석-예매-시스템-4f755b87 데이터베이스 스키마 및 가이드를 제공합니다.

개요
- 프로젝트: 좌석-예매-시스템-4f755b87
- 목적: 일반 사용자를 대상으로 좌석 실시간 예매, 결제 및 예약 관리 기능 제공

데이터 모델 요약
- users: 사용자 계정 및 프로필 정보
- venues: 공연/상영장 정보
- events: 이벤트(영화/공연/스포츠) 일정 및 상태
- seats: 좌석 및 등급 정보(로케이션, 가격 수정치, 접근성 등)
- event_seats: 특정 이벤트의 좌석 가격 및 예약 상태
- bookings: 사용자의 예약 내역 및 상태
- booking_seats: 예약된 좌석과 가격 정보
- payments: 결제 정보

ERD 요약
- users 1 - N bookings
- venues 1 - N events
- events 1 - N event_seats
- seats 1 - N event_seats (via seat_id)
- bookings 1 - N booking_seats
- events 1 - N bookings (through event_seats)

운영 및 사용 방법
- 초기 데이터 로드: database/sample_data.sql 참조
- 성능 최적화: database/indexes.sql 참조
- DDL 확인: database/schema.sql 참조

추가 안내
- 이 스키마는 MySQL InnoDB 엔진에 최적화되어 있습니다.
- 외래 키 제약조건 ON DELETE CASCADE를 사용하여 데이터 무결성 유지
