# 이벤트 신청 API

> 📌 **천지문 × 내 비문학 약점 찾기 챌린지** 신청을 처리하는 API입니다.
> 신청이 성공하면 사용자가 고른 취약 영역·문항 유형에 맞는 **약점 카드**를 함께 반환합니다.

| 항목 | 내용 |
| --- | --- |
| Endpoint | `POST /api/event-applications` |
| Content-Type | `application/json` |
| 인증 | 없음 |
| 저장소 | 메모리 (DB 미사용, [제약 사항](#제약-사항) 참고) |

---

## 1. 요청

### 요청 본문

| 필드 | 타입 | 필수 | 규칙 |
| --- | --- | --- | --- |
| `nickname` | string | ✅ | 앞뒤 공백 제거 후 2~12자, 한글·영문·숫자만 허용 |
| `email` | string | ✅ | 앞뒤 공백 제거·소문자 변환 후 이메일 형식, 최대 254자 |
| `area` | string | ✅ | 아래 [취약 영역](#취약-영역-area) 값 중 하나 |
| `questionType` | string | ✅ | 아래 [문항 유형](#문항-유형-questiontype) 값 중 하나 |
| `agreedToPrivacy` | boolean | ✅ | 반드시 `true` (`"true"`, `1` 등은 거부) |

- 정의되지 않은 필드는 **무시**합니다. (에러로 처리하지 않음)
- 본문은 최대 **4KB**입니다.

### 취약 영역 (`area`)

| 값 | 표시 이름 |
| --- | --- |
| `humanities` | 인문·예술 |
| `social` | 사회·경제 |
| `science` | 과학·기술 |
| `integrated` | 주제 통합 |

### 문항 유형 (`questionType`)

| 값 | 표시 이름 |
| --- | --- |
| `detail` | 세부 정보 확인 |
| `main-idea` | 핵심 내용 파악 |
| `inference` | 추론 |
| `application` | <보기> 적용 |
| `structure` | 글의 구조 파악 |

### 요청 예시

```bash
curl -X POST https://<배포 도메인>/api/event-applications \
  -H "Content-Type: application/json" \
  -d '{
    "nickname": "비문학도전러",
    "email": "student@example.com",
    "area": "science",
    "questionType": "inference",
    "agreedToPrivacy": true
  }'
```

---

## 2. 성공 응답

### `201 Created`

```json
{
  "data": {
    "applicationId": "3f1c9b2e-8a4d-4f6e-9c1a-2b7d5e8f0a11",
    "nickname": "비문학도전러",
    "appliedAt": "2026-12-02T09:00:00.000Z",
    "card": {
      "area": { "value": "science", "label": "과학·기술" },
      "questionType": { "value": "inference", "label": "추론" },
      "title": "지문 밖으로 한 걸음 더 나가는 타입",
      "diagnosis": "지문이 말하지 않은 내용을 배경지식으로 채워서, 근거가 없는 선지를 고르기 쉬워요.",
      "tips": [
        "선지를 고르기 전에 '지문의 어느 문장이 근거인가'를 먼저 짚어요.",
        "과학·기술 지문은 과정·원리를 순서대로 번호를 매겨 따라가요."
      ]
    }
  }
}
```

| 필드 | 설명 |
| --- | --- |
| `applicationId` | 신청 ID (UUID) |
| `nickname` | 공백이 제거된 닉네임 |
| `appliedAt` | 신청 시각 (ISO 8601, UTC) |
| `card.title` | 문항 유형별 한 줄 진단 |
| `card.diagnosis` | 왜 틀리는지에 대한 설명 |
| `card.tips` | [문항 유형별 팁, 영역별 팁] 2개 |

> 💡 같은 `area` × `questionType` 조합이면 항상 같은 카드가 나옵니다.

---

## 3. 에러 응답

### 공통 형식

모든 에러는 아래 형식 하나로 응답합니다. 클라이언트는 `code`로 분기하고, `message`는 그대로 사용자에게 보여줄 수 있습니다.

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "입력값을 다시 확인해주세요.",
    "fields": {
      "nickname": "닉네임은 2~12자로 입력해주세요.",
      "agreedToPrivacy": "개인정보 수집·이용에 동의해주세요."
    }
  }
}
```

- `fields`는 **필드별 첫 번째 에러 메시지**만 담습니다. 폼에서 각 입력칸 아래에 바로 표시하기 위함입니다.
- `fields`는 `VALIDATION_ERROR`, `ALREADY_APPLIED`일 때만 포함됩니다.

### 에러 코드

| 상태 | `code` | 발생 조건 | `message` |
| --- | --- | --- | --- |
| 400 | `INVALID_JSON` | 본문이 올바른 JSON이 아니거나 비어 있음 | 요청 본문을 JSON으로 읽을 수 없어요. |
| 409 | `ALREADY_APPLIED` | 이미 신청한 이메일 | 이미 신청한 이메일이에요. |
| 413 | `PAYLOAD_TOO_LARGE` | 본문이 4KB 초과 | 요청 본문이 너무 커요. |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type`이 `application/json`이 아님 | JSON 형식으로 요청해주세요. |
| 422 | `VALIDATION_ERROR` | 입력값 검증 실패 (본문이 객체가 아닌 경우 포함) | 입력값을 다시 확인해주세요. |
| 500 | `INTERNAL_ERROR` | 예상하지 못한 서버 오류 | 일시적인 오류가 발생했어요. 잠시 후 다시 시도해주세요. |

> ℹ️ `POST` 외의 메서드로 요청하면 Next.js가 `405 Method Not Allowed`를 반환합니다.

### 필드별 검증 메시지 (`422`)

| 필드 | 조건 | 메시지 |
| --- | --- | --- |
| `nickname` | 누락·문자열 아님·공백만 입력 | 닉네임을 입력해주세요. |
| | 2자 미만 또는 12자 초과 | 닉네임은 2~12자로 입력해주세요. |
| | 한글·영문·숫자 외 문자 (공백·특수문자) | 닉네임은 한글, 영문, 숫자만 사용할 수 있어요. |
| `email` | 누락·빈 문자열 | 이메일을 입력해주세요. |
| | 254자 초과 | 이메일이 너무 길어요. |
| | 형식 오류 | 이메일 형식을 확인해주세요. |
| `area` | 누락 또는 정의되지 않은 값 | 취약 영역을 선택해주세요. |
| `questionType` | 누락 또는 정의되지 않은 값 | 문항 유형을 선택해주세요. |
| `agreedToPrivacy` | `true`가 아님 | 개인정보 수집·이용에 동의해주세요. |

### 중복 신청 (`409`)

이메일은 **앞뒤 공백 제거 + 소문자 변환 후** 비교합니다. `Student@Example.com`과 ` student@example.com`은 같은 이메일로 처리됩니다.

```json
{
  "error": {
    "code": "ALREADY_APPLIED",
    "message": "이미 신청한 이메일이에요.",
    "fields": { "email": "이미 신청한 이메일이에요." }
  }
}
```

---

## 4. 처리 흐름

요청은 아래 순서로 검사하며, 처음 실패한 단계의 에러를 반환합니다.

```
Content-Type 확인 ──✗──▶ 415
      │
본문 크기 확인 ─────✗──▶ 413
      │
JSON 파싱 ─────────✗──▶ 400
      │
입력값 검증 (zod) ──✗──▶ 422
      │
저장 (중복 확인) ───✗──▶ 409
      │
약점 카드 생성 ─────────▶ 201

(어느 단계든 예상치 못한 예외 ──▶ 500)
```

---

## 5. 설계 결정

| 결정 | 이유 |
| --- | --- |
| 검증 스키마를 `src/lib`에서 클라이언트·서버가 공유 | 폼과 API의 검증 규칙·메시지가 어긋나지 않도록. 서버 응답의 `fields`를 폼에 그대로 표시할 수 있음 |
| 422(검증 실패)와 400(파싱 실패) 구분 | "요청 자체를 읽을 수 없음"과 "읽었지만 값이 틀림"은 클라이언트의 대응이 다르기 때문 |
| 이메일 정규화 후 중복 판단 | 대소문자·공백 차이로 중복 신청이 통과되지 않도록 |
| 저장소 `save`가 중복 확인과 저장을 한 번에 수행 | "확인 후 저장" 사이의 경쟁 조건 방지. DB로 바꾸면 unique 제약으로 같은 의미를 유지 |
| 핸들러를 팩토리(`createEventApplicationHandler`)로 작성 | 저장소·시계·ID 생성기를 주입해 테스트에서 결과를 고정하고, 저장소 실패도 재현 가능 |
| 500 응답에 내부 정보 미포함 | 에러 상세는 서버 로그에만 남기고 클라이언트에는 일반 메시지만 전달 |

### 코드 위치

| 파일 | 역할 |
| --- | --- |
| `src/app/api/event-applications/route.ts` | 라우트. 핸들러와 저장소 연결만 담당 |
| `src/server/event-application/handler.ts` | 요청 처리 (형식 확인 → 검증 → 저장 → 응답) |
| `src/server/event-application/repository.ts` | 저장소 인터페이스 + 메모리 구현 |
| `src/lib/event-application/schema.ts` | 검증 스키마, 필드별 에러 변환 |
| `src/lib/event-application/options.ts` | 취약 영역·문항 유형 선택지 |
| `src/lib/event-application/weakness-card.ts` | 약점 카드 생성 |
| `src/lib/event-application/api-types.ts` | 응답 타입 (클라이언트·서버 공용) |

---

## 6. 테스트

`npm run test`로 실행하며, CI(`verify` job)에서 매 PR마다 실행됩니다.

| 파일 | 검증 내용 |
| --- | --- |
| `handler.test.ts` | 성공·정규화, 중복 신청, 필드별 검증과 경계값, 415/413/400, 저장소 예외 시 500 및 내부 정보 미노출 |
| `weakness-card.test.ts` | 영역 × 문항 유형 전체 조합(20개)의 카드 생성, 결과 일관성 |
| `route.test.ts` | 실제 라우트에 핸들러·저장소가 연결되어 있는지 |

---

## 제약 사항

> ⚠️ 과제 요구사항에 따라 DB 없이 **메모리 저장소**를 사용합니다.

- 서버가 재시작되면 신청 데이터가 초기화됩니다.
- Vercel 같은 서버리스 환경에서는 인스턴스마다 메모리가 분리되어, 드물게 같은 이메일의 중복 신청이 통과될 수 있습니다.
- `ApplicationRepository` 인터페이스의 구현만 바꾸면 DB로 교체할 수 있으며, 핸들러 코드는 수정할 필요가 없습니다.
