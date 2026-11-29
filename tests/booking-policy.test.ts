import { readFile } from "node:fs/promises";
import { describe, expect, test } from "bun:test";

const migration = await readFile(
  new URL("../drizzle/migrations/0000_constrain_public_booking_submissions.sql", import.meta.url),
  "utf8",
);

describe("public booking submissions", () => {
  test("visitors can insert only customer-provided fields", () => {
    expect(migration).toContain(
      "REVOKE INSERT ON TABLE public.bookings FROM PUBLIC, anon, authenticated;",
    );
    expect(migration).toContain(
      "GRANT INSERT (name, email, whatsapp, age_group, context, session_date, session_time) ON public.bookings TO anon, authenticated;",
    );
  });

  test("booking fields are constrained to the form's accepted lengths", () => {
    expect(migration).toContain("char_length(btrim(name)) BETWEEN 1 AND 100");
    expect(migration).toContain("char_length(btrim(email)) BETWEEN 3 AND 255");
    expect(migration).toContain("char_length(btrim(whatsapp)) BETWEEN 1 AND 30");
    expect(migration).toContain("char_length(age_group) <= 60");
    expect(migration).toContain("char_length(context) <= 1000");
    expect(migration).toContain("char_length(btrim(session_time)) BETWEEN 1 AND 20");
  });
});