import { describe, expect, it } from "vitest";
import {
  buildParseArgv,
  getFlagValue,
  getCommandPath,
  getPrimaryCommand,
  getPositiveIntFlagValue,
  getVerboseFlag,
  hasHelpOrVersion,
  hasFlag,
  shouldMigrateState,
  shouldMigrateStateFromPath,
} from "./argv.js";

describe("argv helpers", () => {
  it("detects help/version flags", () => {
    expect(hasHelpOrVersion(["node", "Pegasus-kai", "--help"])).toBe(true);
    expect(hasHelpOrVersion(["node", "Pegasus-kai", "-V"])).toBe(true);
    expect(hasHelpOrVersion(["node", "Pegasus-kai", "status"])).toBe(false);
  });

  it("extracts command path ignoring flags and terminator", () => {
    expect(getCommandPath(["node", "Pegasus-kai", "status", "--json"], 2)).toEqual(["status"]);
    expect(getCommandPath(["node", "Pegasus-kai", "agents", "list"], 2)).toEqual(["agents", "list"]);
    expect(getCommandPath(["node", "Pegasus-kai", "status", "--", "ignored"], 2)).toEqual(["status"]);
  });

  it("returns primary command", () => {
    expect(getPrimaryCommand(["node", "Pegasus-kai", "agents", "list"])).toBe("agents");
    expect(getPrimaryCommand(["node", "Pegasus-kai"])).toBeNull();
  });

  it("parses boolean flags and ignores terminator", () => {
    expect(hasFlag(["node", "Pegasus-kai", "status", "--json"], "--json")).toBe(true);
    expect(hasFlag(["node", "Pegasus-kai", "--", "--json"], "--json")).toBe(false);
  });

  it("extracts flag values with equals and missing values", () => {
    expect(getFlagValue(["node", "Pegasus-kai", "status", "--timeout", "5000"], "--timeout")).toBe(
      "5000",
    );
    expect(getFlagValue(["node", "Pegasus-kai", "status", "--timeout=2500"], "--timeout")).toBe(
      "2500",
    );
    expect(getFlagValue(["node", "Pegasus-kai", "status", "--timeout"], "--timeout")).toBeNull();
    expect(getFlagValue(["node", "Pegasus-kai", "status", "--timeout", "--json"], "--timeout")).toBe(
      null,
    );
    expect(getFlagValue(["node", "Pegasus-kai", "--", "--timeout=99"], "--timeout")).toBeUndefined();
  });

  it("parses verbose flags", () => {
    expect(getVerboseFlag(["node", "Pegasus-kai", "status", "--verbose"])).toBe(true);
    expect(getVerboseFlag(["node", "Pegasus-kai", "status", "--debug"])).toBe(false);
    expect(getVerboseFlag(["node", "Pegasus-kai", "status", "--debug"], { includeDebug: true })).toBe(
      true,
    );
  });

  it("parses positive integer flag values", () => {
    expect(getPositiveIntFlagValue(["node", "Pegasus-kai", "status"], "--timeout")).toBeUndefined();
    expect(
      getPositiveIntFlagValue(["node", "Pegasus-kai", "status", "--timeout"], "--timeout"),
    ).toBeNull();
    expect(
      getPositiveIntFlagValue(["node", "Pegasus-kai", "status", "--timeout", "5000"], "--timeout"),
    ).toBe(5000);
    expect(
      getPositiveIntFlagValue(["node", "Pegasus-kai", "status", "--timeout", "nope"], "--timeout"),
    ).toBeUndefined();
  });

  it("builds parse argv from raw args", () => {
    const nodeArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node", "Pegasus-kai", "status"],
    });
    expect(nodeArgv).toEqual(["node", "Pegasus-kai", "status"]);

    const versionedNodeArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node-22", "Pegasus-kai", "status"],
    });
    expect(versionedNodeArgv).toEqual(["node-22", "Pegasus-kai", "status"]);

    const versionedNodeWindowsArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node-22.2.0.exe", "Pegasus-kai", "status"],
    });
    expect(versionedNodeWindowsArgv).toEqual(["node-22.2.0.exe", "Pegasus-kai", "status"]);

    const versionedNodePatchlessArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node-22.2", "Pegasus-kai", "status"],
    });
    expect(versionedNodePatchlessArgv).toEqual(["node-22.2", "Pegasus-kai", "status"]);

    const versionedNodeWindowsPatchlessArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node-22.2.exe", "Pegasus-kai", "status"],
    });
    expect(versionedNodeWindowsPatchlessArgv).toEqual(["node-22.2.exe", "Pegasus-kai", "status"]);

    const versionedNodeWithPathArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["/usr/bin/node-22.2.0", "Pegasus-kai", "status"],
    });
    expect(versionedNodeWithPathArgv).toEqual(["/usr/bin/node-22.2.0", "Pegasus-kai", "status"]);

    const nodejsArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["nodejs", "Pegasus-kai", "status"],
    });
    expect(nodejsArgv).toEqual(["nodejs", "Pegasus-kai", "status"]);

    const nonVersionedNodeArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["node-dev", "Pegasus-kai", "status"],
    });
    expect(nonVersionedNodeArgv).toEqual(["node", "Pegasus-kai", "node-dev", "Pegasus-kai", "status"]);

    const directArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["Pegasus-kai", "status"],
    });
    expect(directArgv).toEqual(["node", "Pegasus-kai", "status"]);

    const bunArgv = buildParseArgv({
      programName: "Pegasus-kai",
      rawArgs: ["bun", "src/entry.ts", "status"],
    });
    expect(bunArgv).toEqual(["bun", "src/entry.ts", "status"]);
  });

  it("builds parse argv from fallback args", () => {
    const fallbackArgv = buildParseArgv({
      programName: "Pegasus-kai",
      fallbackArgv: ["status"],
    });
    expect(fallbackArgv).toEqual(["node", "Pegasus-kai", "status"]);
  });

  it("decides when to migrate state", () => {
    expect(shouldMigrateState(["node", "Pegasus-kai", "status"])).toBe(false);
    expect(shouldMigrateState(["node", "Pegasus-kai", "health"])).toBe(false);
    expect(shouldMigrateState(["node", "Pegasus-kai", "sessions"])).toBe(false);
    expect(shouldMigrateState(["node", "Pegasus-kai", "memory", "status"])).toBe(false);
    expect(shouldMigrateState(["node", "Pegasus-kai", "agent", "--message", "hi"])).toBe(false);
    expect(shouldMigrateState(["node", "Pegasus-kai", "agents", "list"])).toBe(true);
    expect(shouldMigrateState(["node", "Pegasus-kai", "message", "send"])).toBe(true);
  });

  it("reuses command path for migrate state decisions", () => {
    expect(shouldMigrateStateFromPath(["status"])).toBe(false);
    expect(shouldMigrateStateFromPath(["agents", "list"])).toBe(true);
  });
});
