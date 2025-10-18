import configuration from "./configuration.ts";
import * as Sentry from "@sentry/bun";

Sentry.init({
  dsn: configuration.sentryDsn,
  environment: configuration.environment,
  release: configuration.gitSha,
});

import "./db/index.ts";
import "./discord/index.ts";
import "./server/index.ts";
