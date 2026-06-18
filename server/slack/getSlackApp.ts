import type { App, HTTPReceiver } from "@slack/bolt";
import { createSlackApp, type SlackBoltBundle } from "./createApp";
import { validateConfig } from "./config";

type GlobalSlack = {
  bolt?: SlackBoltBundle;
};

const globalForSlack = globalThis as unknown as GlobalSlack;

export function getSlackBundle(): SlackBoltBundle {
  if (!globalForSlack.bolt) {
    validateConfig();
    globalForSlack.bolt = createSlackApp();
  }
  return globalForSlack.bolt;
}

export function getSlackApp(): App {
  return getSlackBundle().app;
}

export function getSlackReceiver(): HTTPReceiver | undefined {
  return getSlackBundle().receiver;
}
