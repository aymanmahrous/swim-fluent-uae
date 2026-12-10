import assert from "node:assert/strict";
import test from "node:test";
import {
  ANALYTICS_CONSENT_EVENT,
  publishAnalyticsConsentDecision,
  readAnalyticsConsentDecision,
} from "../src/platform/analytics-consent.ts";

function installWindow(localStorage, events = []) {
  globalThis.window = {
    localStorage,
    dispatchEvent: (event) => {
      events.push(event);
      return true;
    },
  };
  return events;
}

test("analytics consent persists accepted and rejected decisions", () => {
  const previousWindow = globalThis.window;
  const values = new Map();
  const events = installWindow({
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  });

  try {
    assert.equal(readAnalyticsConsentDecision(), null);

    publishAnalyticsConsentDecision("accepted");
    assert.equal(values.get("relaxfix:analytics-consent"), "accepted");
    assert.equal(readAnalyticsConsentDecision(), "accepted");
    assert.equal(events.at(-1)?.type, ANALYTICS_CONSENT_EVENT);
    assert.equal(events.at(-1)?.detail, "accepted");

    publishAnalyticsConsentDecision("rejected");
    assert.equal(values.get("relaxfix:analytics-consent"), "rejected");
    assert.equal(readAnalyticsConsentDecision(), "rejected");
    assert.equal(events.at(-1)?.detail, "rejected");
  } finally {
    globalThis.window = previousWindow;
  }
});

test("analytics consent fails closed when storage is unavailable", () => {
  const previousWindow = globalThis.window;
  const events = installWindow({
    getItem: () => {
      throw new Error("storage blocked");
    },
    setItem: () => {
      throw new Error("storage blocked");
    },
  });

  try {
    assert.equal(readAnalyticsConsentDecision(), null);
    assert.doesNotThrow(() => publishAnalyticsConsentDecision("accepted"));
    assert.equal(events.at(-1)?.detail, "accepted");
  } finally {
    globalThis.window = previousWindow;
  }
});
