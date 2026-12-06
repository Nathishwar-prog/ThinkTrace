import { api } from "@/lib/server/api";
import { updateProfile } from "@/lib/server/services";
export const PATCH = (request: Request) =>
  api(request, updateProfile, { public: false, mutation: true });
