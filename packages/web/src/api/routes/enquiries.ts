import { z } from "zod";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

const input = z.object({
  kind: z.enum(["admission", "contact"]),
  parentName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(160).optional().or(z.literal("")),
  childName: z.string().trim().max(120).optional(),
  level: z.string().trim().max(60).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const enquiries = {
  create: base.input(input).handler(async ({ input }) => {
    const [row] = await db
      .insert(schema.enquiries)
      .values({ ...input, email: input.email || null })
      .returning({ id: schema.enquiries.id });
    return { ok: true, id: row.id };
  }),
};
