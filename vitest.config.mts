import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // tsconfig의 "@/*" 경로 별칭을 테스트에서도 사용
    tsconfigPaths: true,
  },
  test: {
    // API(route handler) 테스트가 중심이라 브라우저 환경 대신 Node 환경에서 실행
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
