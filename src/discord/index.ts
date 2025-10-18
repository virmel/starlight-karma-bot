import { Events } from "discord.js";
import { handleKarma } from "../karma/commands.ts";
import "./rest.ts";
import client from "./client.ts";

client.on(Events.InteractionCreate, (interaction) => {
  void (async () => {
    try {
      if (!interaction.isChatInputCommand()) {
        return;
      }
      switch (interaction.commandName) {
        case "karma":
          await handleKarma(interaction);
          break;
      }
    } catch (e) {
      console.error(e);
    }
  })();
});
