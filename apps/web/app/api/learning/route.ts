import { api } from "@/lib/server/api";
import { learningMutation, learningSnapshot } from "@/lib/server/learning";
export const GET = (request: Request) => api(request, learningSnapshot);
export const POST = (request: Request) =>
  api(request, learningMutation, { mutation: true });
