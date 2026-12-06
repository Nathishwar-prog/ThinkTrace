import { api } from "@/lib/server/api";
import { updateLearning } from "@/lib/server/services";
export const PATCH = (request: Request) =>
  api(request, updateLearning, { public: false, mutation: true });
