import { createEventApplicationHandler } from "@/server/event-application/handler";
import { applicationRepository } from "@/server/event-application/repository";

export const POST = createEventApplicationHandler({
  repository: applicationRepository,
});
