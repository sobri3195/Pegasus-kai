import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatCliCommand } from "./command-format.js";
import { applyCliProfileEnv, parseCliProfileArgs } from "./profile.js";

describe("parseCliProfileArgs", () => {
  it("leaves gateway --dev for subcommands", () => {
    const res = parseCliProfileArgs([
      "node",
      "Pegasus-kai",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBeNull();
    expect(res.argv).toEqual(["node", "Pegasus-kai", "gateway", "--dev", "--allow-unconfigured"]);
  });

  it("still accepts global --dev before subcommand", () => {
    const res = parseCliProfileArgs(["node", "Pegasus-kai", "--dev", "gateway"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("dev");
    expect(res.argv).toEqual(["node", "Pegasus-kai", "gateway"]);
  });

  it("parses --profile value and strips it", () => {
    const res = parseCliProfileArgs(["node", "Pegasus-kai", "--profile", "work", "status"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("work");
    expect(res.argv).toEqual(["node", "Pegasus-kai", "status"]);
  });

  it("rejects missing profile value", () => {
    const res = parseCliProfileArgs(["node", "Pegasus-kai", "--profile"]);
    expect(res.ok).toBe(false);
  });

  it("rejects combining --dev with --profile (dev first)", () => {
    const res = parseCliProfileArgs(["node", "Pegasus-kai", "--dev", "--profile", "work", "status"]);
    expect(res.ok).toBe(false);
  });

  it("rejects combining --dev with --profile (profile first)", () => {
    const res = parseCliProfileArgs(["node", "Pegasus-kai", "--profile", "work", "--dev", "status"]);
    expect(res.ok).toBe(false);
  });
});

describe("applyCliProfileEnv", () => {
  it("fills env defaults for dev profile", () => {
    const env: Record<string, string | undefined> = {};
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    const expectedStateDir = path.join("/home/peter", ".Pegasus-kai-dev");
    expect(env.Pegasus-kai_PROFILE).toBe("dev");
    expect(env.Pegasus-kai_STATE_DIR).toBe(expectedStateDir);
    expect(env.Pegasus-kai_CONFIG_PATH).toBe(path.join(expectedStateDir, "Pegasus-kai.json"));
    expect(env.Pegasus-kai_GATEWAY_PORT).toBe("19001");
  });

  it("does not override explicit env values", () => {
    const env: Record<string, string | undefined> = {
      Pegasus-kai_STATE_DIR: "/custom",
      Pegasus-kai_GATEWAY_PORT: "19099",
    };
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    expect(env.Pegasus-kai_STATE_DIR).toBe("/custom");
    expect(env.Pegasus-kai_GATEWAY_PORT).toBe("19099");
    expect(env.Pegasus-kai_CONFIG_PATH).toBe(path.join("/custom", "Pegasus-kai.json"));
  });
});

describe("formatCliCommand", () => {
  it("returns command unchanged when no profile is set", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", {})).toBe("Pegasus-kai doctor --fix");
  });

  it("returns command unchanged when profile is default", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", { Pegasus-kai_PROFILE: "default" })).toBe(
      "Pegasus-kai doctor --fix",
    );
  });

  it("returns command unchanged when profile is Default (case-insensitive)", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", { Pegasus-kai_PROFILE: "Default" })).toBe(
      "Pegasus-kai doctor --fix",
    );
  });

  it("returns command unchanged when profile is invalid", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", { Pegasus-kai_PROFILE: "bad profile" })).toBe(
      "Pegasus-kai doctor --fix",
    );
  });

  it("returns command unchanged when --profile is already present", () => {
    expect(
      formatCliCommand("Pegasus-kai --profile work doctor --fix", { Pegasus-kai_PROFILE: "work" }),
    ).toBe("Pegasus-kai --profile work doctor --fix");
  });

  it("returns command unchanged when --dev is already present", () => {
    expect(formatCliCommand("Pegasus-kai --dev doctor", { Pegasus-kai_PROFILE: "dev" })).toBe(
      "Pegasus-kai --dev doctor",
    );
  });

  it("inserts --profile flag when profile is set", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", { Pegasus-kai_PROFILE: "work" })).toBe(
      "Pegasus-kai --profile work doctor --fix",
    );
  });

  it("trims whitespace from profile", () => {
    expect(formatCliCommand("Pegasus-kai doctor --fix", { Pegasus-kai_PROFILE: "  jbPegasus-kai  " })).toBe(
      "Pegasus-kai --profile jbPegasus-kai doctor --fix",
    );
  });

  it("handles command with no args after Pegasus-kai", () => {
    expect(formatCliCommand("Pegasus-kai", { Pegasus-kai_PROFILE: "test" })).toBe(
      "Pegasus-kai --profile test",
    );
  });

  it("handles pnpm wrapper", () => {
    expect(formatCliCommand("pnpm Pegasus-kai doctor", { Pegasus-kai_PROFILE: "work" })).toBe(
      "pnpm Pegasus-kai --profile work doctor",
    );
  });
});
