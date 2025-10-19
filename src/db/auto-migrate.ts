import { dataSource } from "./index.ts";
import { Karma } from "./karma.ts";
import type { Client } from "discord.js";

/**
 * Automatically migrates legacy karma records to a guild.
 *
 * Strategy:
 * - If bot is in exactly ONE guild: auto-assign all legacy karma to that guild
 * - If bot is in multiple guilds: use DEFAULT_GUILD_ID env var if set
 * - Otherwise: log warning and skip migration (user must run manual migration)
 */
export async function autoMigrateLegacyKarma(client: Client): Promise<void> {
  console.log("[Migration] Checking for legacy karma records...");

  // Count records that need migration
  const legacyCount = await dataSource
    .getRepository(Karma)
    .createQueryBuilder("karma")
    .where("karma.guildId IS NULL")
    .getCount();

  if (legacyCount === 0) {
    console.log("[Migration] ✅ No legacy karma records found");
    return;
  }

  console.log(`[Migration] Found ${legacyCount.toString()} legacy karma record(s) without a guildId`);

  // Determine which guild to assign legacy karma to
  let targetGuildId: string | undefined;

  // Strategy 1: Check environment variable
  const defaultGuildId = process.env["DEFAULT_GUILD_ID"];
  if (defaultGuildId) {
    console.log(`[Migration] Using DEFAULT_GUILD_ID from environment: ${defaultGuildId}`);
    targetGuildId = defaultGuildId;
  } else {
    // Strategy 2: Auto-detect if bot is only in one guild
    const guilds = await client.guilds.fetch();
    console.log(`[Migration] Bot is currently in ${guilds.size.toString()} guild(s)`);

    if (guilds.size === 1) {
      const guild = guilds.first();
      if (guild) {
        targetGuildId = guild.id;
        console.log(`[Migration] Bot is in only one guild: ${guild.name} (${guild.id})`);
        console.log(`[Migration] Auto-assigning legacy karma to this guild`);
      }
    } else if (guilds.size > 1) {
      console.warn(`[Migration] ⚠️  Bot is in ${guilds.size.toString()} guilds. Cannot auto-migrate legacy karma.`);
      console.warn(`[Migration] Set DEFAULT_GUILD_ID environment variable to specify which guild to use,`);
      console.warn(`[Migration] or run: GUILD_ID=<guild_id> bun run migrate:legacy-karma`);
      return;
    }
  }

  if (!targetGuildId) {
    console.warn("[Migration] ⚠️  Could not determine target guild for legacy karma");
    return;
  }

  // Perform the migration
  try {
    console.log(`[Migration] Migrating ${legacyCount.toString()} legacy karma record(s) to guild ${targetGuildId}...`);

    const result = await dataSource
      .getRepository(Karma)
      .createQueryBuilder()
      .update(Karma)
      .set({ guildId: targetGuildId })
      .where("guildId IS NULL")
      .execute();

    console.log(`[Migration] ✅ Successfully migrated ${String(result.affected)} karma record(s)`);
  } catch (error: unknown) {
    console.error("[Migration] ❌ Failed to migrate legacy karma:", error);
    // Don't throw - allow bot to continue starting up
  }
}
