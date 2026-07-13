CREATE TABLE IF NOT EXISTS "a" (
  "id" SERIAL PRIMARY KEY,
  "b_id" INT
);
CREATE TABLE IF NOT EXISTS "b" (
  "id" SERIAL PRIMARY KEY,
  "a_id" INT
);

ALTER TABLE "a" ADD CONSTRAINT b_table_reference FOREIGN KEY ("b_id") REFERENCES "b"("id");
ALTER TABLE "b" ADD CONSTRAINT a_table_reference FOREIGN KEY ("a_id") REFERENCES "a"("id");

insert into "b" ("a_id") VALUES (null), (null), (null), (null), (null), (null), (null), (null), (null), (null);
insert into "a" ("b_id") VALUES (null), (null), (null), (null), (null), (null), (null), (null), (null), (null);
UPDATE "a" SET "b_id" = FLOOR(RANDOM() * 10) + 1 WHERE id % 3 = 0;
SELECT "a".id "a_id", "b".id "b_id" FROM "a" join "b" ON "a".b_id = "b".id;
SELECT "a".id "a_id", "b".id "b_id" FROM "a" left join "b" ON "a".b_id = "b".id;
SELECT "a".id "a_id", "b".id "b_id" FROM "a" right join "b" ON "a".b_id = "b".id;
SELECT "a".id "a_id", "b".id "b_id" FROM "a" full join "b" ON "a".b_id = "b".id;