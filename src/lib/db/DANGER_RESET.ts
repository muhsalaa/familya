import { sql } from "drizzle-orm";
import { db } from "./";

async function resetDatabase() {
  console.log("🗑️ Dropping all tables and custom types (enums)...");

  // Drop all tables in the current schema
  await db.execute(
    sql.raw(`
    DO $$ DECLARE
        r RECORD;
    BEGIN
        FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = current_schema()) LOOP
            EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE;';
        END LOOP;
    END $$;
  `)
  );

  // Drop all custom enum types
  await db.execute(
    sql.raw(`
    DO $$ DECLARE
        r RECORD;
    BEGIN
        FOR r IN (SELECT typname FROM pg_type WHERE typcategory = 'E') LOOP
            EXECUTE 'DROP TYPE IF EXISTS ' || quote_ident(r.typname) || ' CASCADE;';
        END LOOP;
    END $$;
  `)
  );

  console.log("✅ Database schema dropped. Ready for fresh migration!");

  process.exit(0);
}

resetDatabase();
