import { App, HTTPReceiver } from "@slack/bolt";
import {
  config,
  installUrl,
  isOAuthMode,
  isSocketMode,
  oauthRedirectUrl,
  SLACK_API_PREFIX,
  slackEventsUrl,
} from "./config";
import { resolveInstallationStore } from "./resolveInstallationStore";
import {
  renderInstallFailureHtml,
  renderInstallSuccessHtml,
} from "./oauth-pages";
import { registerHandlers } from "./registerHandlers";
import { resolvePostInstallRedirectUrl } from "./slackRedirect";

export type SlackBoltBundle = {
  app: App;
  receiver?: HTTPReceiver;
};

export function createSlackApp(): SlackBoltBundle {
  const socketMode = isSocketMode();
  const oauth = isOAuthMode();

  let receiver: HTTPReceiver | undefined;

  if (!socketMode) {
    receiver = oauth
      ? new HTTPReceiver({
          signingSecret: config.signingSecret,
          clientId: config.clientId,
          clientSecret: config.clientSecret,
          stateSecret: config.stateSecret,
          scopes: [...config.botScopes],
          installationStore: resolveInstallationStore(),
          endpoints: `${SLACK_API_PREFIX}/events`,
          redirectUri: oauthRedirectUrl(),
          processBeforeResponse: false,
          installerOptions: {
            directInstall: true,
            installPath: `${SLACK_API_PREFIX}/install`,
            redirectUriPath: `${SLACK_API_PREFIX}/oauth_redirect`,
            stateVerification: false,
            callbackOptions: {
              success: async (installation, _opts, _req, res) => {
                const redirectUrl = await resolvePostInstallRedirectUrl(installation);
                res.setHeader("Content-Type", "text/html; charset=utf-8");
                res.end(renderInstallSuccessHtml(redirectUrl));
              },
              failure: (error, _opts, _req, res) => {
                console.error("OAuth install failed:", error);
                res.setHeader("Content-Type", "text/html; charset=utf-8");
                res.statusCode = 500;
                res.end(renderInstallFailureHtml());
              },
            },
          },
        })
      : new HTTPReceiver({
          signingSecret: config.signingSecret,
          endpoints: `${SLACK_API_PREFIX}/events`,
          processBeforeResponse: false,
        });
  }

  const app = oauth
    ? new App({ receiver })
    : new App({
        token: config.botToken,
        signingSecret: config.signingSecret,
        socketMode,
        receiver,
        ...(socketMode ? { appToken: config.appToken } : {}),
      });

  registerHandlers(app);
  return { app, receiver };
}

export function logSlackStartup(): void {
  const oauth = isOAuthMode();
  const socketMode = isSocketMode();

  console.log(`Qikobot Slack — ${config.appUrl}`);
  if (socketMode) {
    console.log("Transport: Socket Mode");
  } else {
    console.log(`Install: ${installUrl()}`);
    console.log(`Slack events: ${slackEventsUrl()}`);
    console.log(`OAuth redirect: ${oauthRedirectUrl()}`);
  }
  console.log(`Mode: ${oauth ? "OAuth (multi-workspace)" : "single-workspace dev token"}`);
  console.log("Installation store: file (data/slack/)");
}
