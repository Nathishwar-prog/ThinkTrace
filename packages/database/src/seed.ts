import { levels, modules, validateCurriculum } from "@thinktrace/curriculum";
import { createDatabase } from "./client";
import {
  curriculumLevels,
  curriculumModules,
  modulePrerequisites,
} from "./schema";
export async function seed(url: string) {
  validateCurriculum(modules);
  const { db, sql } = createDatabase(url);
  try {
    await db.transaction(async (tx) => {
      for (const level of levels)
        await tx
          .insert(curriculumLevels)
          .values(level)
          .onConflictDoUpdate({ target: curriculumLevels.id, set: level });
      for (const { prerequisites: _, ...m } of modules)
        await tx
          .insert(curriculumModules)
          .values({ ...m, releaseStatus: "PLANNED" })
          .onConflictDoUpdate({
            target: curriculumModules.id,
            set: {
              title: m.title,
              description: m.description,
              displayOrder: m.displayOrder,
              difficulty: m.difficulty,
            },
          });
      for (const m of modules)
        for (const dep of m.prerequisites)
          await tx
            .insert(modulePrerequisites)
            .values({ moduleId: m.id, prerequisiteModuleId: dep })
            .onConflictDoNothing();
    });
  } finally {
    await sql.end();
  }
}
if (process.argv[1]?.endsWith("seed.ts")) {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL");
  await seed(process.env.DATABASE_URL);
  console.log(
    "Seeded six levels and forty module definitions; existing publication states preserved",
  );
}
