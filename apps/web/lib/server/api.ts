import "server-only";
import { ZodError } from "zod";
import { getCurrentSession } from "./auth";
import { AppError } from "./services";
export async function api(
  request: Request,
  action: (body: unknown) => Promise<unknown>,
  options: { public?: boolean; mutation?: boolean } = {},
) {
  try {
    if (!options.public) {
      const s = await getCurrentSession();
      if (!s)
        throw new AppError("UNAUTHENTICATED", "Sign in to continue.", 401);
      if (!s.user.emailVerified)
        throw new AppError("UNVERIFIED", "Verify your email first.", 403);
    }
    let body: unknown;
    if (options.mutation) {
      if (request.headers.get("origin") !== process.env.BETTER_AUTH_URL)
        throw new AppError(
          "INVALID_ORIGIN",
          "Request origin not allowed.",
          403,
        );
      if (!request.headers.get("content-type")?.includes("application/json"))
        throw new AppError("INVALID_CONTENT_TYPE", "Expected JSON.", 415);
      const reader = request.body?.getReader();
      const chunks: Uint8Array[] = [];
      let bytes = 0;
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > 8192) {
            await reader.cancel();
            throw new AppError(
              "PAYLOAD_TOO_LARGE",
              "Request is too large.",
              413,
            );
          }
          chunks.push(value);
        }
      }
      const merged = new Uint8Array(bytes);
      let offset = 0;
      for (const chunk of chunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
      }
      const raw = new TextDecoder().decode(merged);
      try {
        body = JSON.parse(raw);
      } catch {
        throw new AppError("INVALID_JSON", "Expected a JSON object.");
      }
    }
    return Response.json(
      { success: true, data: await action(body) },
      {
        headers: {
          "Cache-Control": options.public ? "public, max-age=60" : "no-store",
        },
      },
    );
  } catch (error) {
    if (error instanceof ZodError)
      return Response.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Please check the provided information.",
            fields: error.flatten().fieldErrors,
          },
        },
        { status: 422 },
      );
    if (error instanceof AppError)
      return Response.json(
        { success: false, error: { code: error.code, message: error.message } },
        { status: error.status },
      );
    const cause =
      error instanceof Error && "cause" in error ? error.cause : error;
    if (
      typeof cause === "object" &&
      cause &&
      "code" in cause &&
      cause.code === "23505"
    )
      return Response.json(
        {
          success: false,
          error: {
            code: "CONFLICT",
            message: "That username is already taken.",
          },
        },
        { status: 409 },
      );
    console.error(
      JSON.stringify({
        event: "request_failed",
        requestId: crypto.randomUUID(),
      }),
    );
    return Response.json(
      {
        success: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "Something went wrong. Please try again.",
        },
      },
      { status: 500 },
    );
  }
}
