import { api } from "@/lib/server/api";
import { getCurriculum } from "@/lib/server/services";
export const GET = (request: Request) =>
  api(request, getCurriculum, { public: true, mutation: false });
