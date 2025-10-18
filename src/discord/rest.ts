import { REST, Routes } from "discord.js";
import Configuration from "../configuration.ts";
import { karmaCommand } from "../karma/commands.ts";

// the commands API is rate limited.
// we only need to update commands when the interfaces have changed.
const updateCommands = false;

const rest = new REST({ version: "10" }).setToken(Configuration.discordToken);

// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
if (updateCommands) {
  try {
    const commands = [karmaCommand.toJSON()];
    console.log(commands);
    await rest.put(Routes.applicationCommands(Configuration.applicationId), {
      body: commands,
    });
  } catch (error) {
    console.error(error);
  }
}
