import { api } from "@/lib/server/api";
import { completeOnboarding } from "@/lib/server/services";
export const POST = (request: Request) =>
  api(request, completeOnboarding, { public: false, mutation: true });
