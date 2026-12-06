import { database, user, auditLogs } from "@thinktrace/database";
import { eq } from "drizzle-orm";
const email = process.argv[2];
if (!email) throw new Error("Usage: pnpm admin:init verified-user@example.com");
const { db, sql } = database();
try {
  await db.transaction(async (tx) => {
    const [found] = await tx
      .select({ id: user.id, verified: user.emailVerified })
      .from(user)
      .where(eq(user.email, email.toLowerCase()));
    if (!found?.verified)
      throw new Error("Register and verify this account first");
    await tx.update(user).set({ role: "admin" }).where(eq(user.id, found.id));
    await tx.insert(auditLogs).values({
      actorUserId: found.id,
      action: "ADMIN_INITIALIZED",
      targetType: "user",
      targetId: found.id,
    });
  });
  console.log("Administrator initialized");
} finally {
  await sql.end();
}
