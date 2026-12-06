import { api } from "@/lib/server/api";
import { getMyData } from "@/lib/server/services";
export const GET = (request: Request) =>
  api(request, getMyData, { public: false, mutation: false });
