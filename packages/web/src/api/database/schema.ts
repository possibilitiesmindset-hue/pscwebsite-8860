import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const enquiries = sqliteTable("enquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull(), // "admission" | "contact"
  parentName: text("parent_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  childName: text("child_name"),
  level: text("level"),
  message: text("message"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
