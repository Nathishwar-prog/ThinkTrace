import { api } from "@/lib/server/api";
import { updatePreferences } from "@/lib/server/services";
export const PATCH = (request: Request) =>
  api(request, updatePreferences, { public: false, mutation: true });
import { getMyData } from "@/lib/server/services";
export const GET = (request: Request) =>
  api(request, async () => (await getMyData()).preferences);
