// required for type orm
import "reflect-metadata";
import { DataSource } from "typeorm";
import { Karma } from "./Karma.ts";
import { KarmaCounts } from "./KarmaCounts.ts";
import { KarmaGiven } from "./KarmaGiven.ts";
import { KarmaReceived } from "./KarmaReceived.ts";
import { Person } from "./Person.ts";
import configuration from "../configuration.ts";

export const dataSource = new DataSource({
  type: "better-sqlite3",
  database: `${configuration.dataDir}/glitter.sqlite`,
  synchronize: true,
  logging: true,
  entities: [Karma, Person, KarmaGiven, KarmaReceived, KarmaCounts],
  subscribers: [],
  migrations: [],
});

await dataSource.initialize();
