import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 32 }).notNull(),
  description: varchar({ length: 100 }).notNull(),
  price: integer().notNull(),
  images: varchar({ length: 255 }).notNull().unique(),
});
