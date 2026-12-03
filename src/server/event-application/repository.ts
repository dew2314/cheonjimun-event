import type { EventApplication } from "@/lib/event-application/schema";

export type StoredApplication = EventApplication & {
  id: string;
  appliedAt: Date;
};

export type SaveResult = { ok: true } | { ok: false; reason: "duplicate_email" };

/**
 * 신청 저장소. 과제 요구사항상 DB 없이 메모리 구현을 쓰지만,
 * 핸들러는 이 인터페이스에만 의존하므로 실제 DB로 교체할 수 있다.
 *
 * save는 "중복 확인 + 저장"을 한 번에 처리한다. (DB의 unique 제약처럼 동작해 경쟁 조건을 막기 위함)
 */
export interface ApplicationRepository {
  save(application: StoredApplication): Promise<SaveResult>;
}

export class InMemoryApplicationRepository implements ApplicationRepository {
  private readonly byEmail = new Map<string, StoredApplication>();

  async save(application: StoredApplication): Promise<SaveResult> {
    if (this.byEmail.has(application.email)) {
      return { ok: false, reason: "duplicate_email" };
    }
    this.byEmail.set(application.email, application);
    return { ok: true };
  }

  get size(): number {
    return this.byEmail.size;
  }
}

/**
 * 앱 전역에서 쓰는 저장소 인스턴스.
 * 서버리스 환경에서는 인스턴스마다 메모리가 분리되고 재시작 시 초기화된다. (DB 미사용 과제 범위)
 */
export const applicationRepository: ApplicationRepository =
  new InMemoryApplicationRepository();
