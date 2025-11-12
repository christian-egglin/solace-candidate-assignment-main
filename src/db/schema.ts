import { sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  serial,
  timestamp,
  bigint,
  index
} from "drizzle-orm/pg-core";

const advocates = pgTable("advocates", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  city: text("city").notNull(),
  degree: text("degree").notNull(),
  // CODE CHANGE: fixing mismatched property name - could also use array type rather than jsonb (something like - text("specialties").array().notNull().default([]))
  specialties: jsonb("specialties").default([]).notNull(),
  yearsOfExperience: integer("years_of_experience").notNull(),
  // CODE CHANGE: I would store this as a string, that way we don't lose leading zeros but also because it would be more easily searchable and doesn't make sense to store as a number
  phoneNumber: text("phone_number").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  // CODE CHANGE: add indexes for faster look up times - especially important with larger datasets
  firstNameIdx: index("first_name_idx").on(table.firstName),
  lastNameIdx: index("last_name_idx").on(table.lastName),
  cityIdx: index("city_idx").on(table.city),
  degreeIdx: index("degree_idx").on(table.degree),
  specialtiesGinIdx: index("specialties_gin_idx").using('gin', table.specialties)
}));

export { advocates };