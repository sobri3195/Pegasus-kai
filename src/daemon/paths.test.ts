import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveGatewayStateDir } from "./paths.js";

describe("resolveGatewayStateDir", () => {
  it("uses the default state dir when no overrides are set", () => {
    const env = { HOME: "/Users/test" };
    expect(resolveGatewayStateDir(env)).toBe(path.join("/Users/test", ".Pegasus-kai"));
  });

  it("appends the profile suffix when set", () => {
    const env = { HOME: "/Users/test", Pegasus-kai_PROFILE: "rescue" };
    expect(resolveGatewayStateDir(env)).toBe(path.join("/Users/test", ".Pegasus-kai-rescue"));
  });

  it("treats default profiles as the base state dir", () => {
    const env = { HOME: "/Users/test", Pegasus-kai_PROFILE: "Default" };
    expect(resolveGatewayStateDir(env)).toBe(path.join("/Users/test", ".Pegasus-kai"));
  });

  it("uses Pegasus-kai_STATE_DIR when provided", () => {
    const env = { HOME: "/Users/test", Pegasus-kai_STATE_DIR: "/var/lib/Pegasus-kai" };
    expect(resolveGatewayStateDir(env)).toBe(path.resolve("/var/lib/Pegasus-kai"));
  });

  it("expands ~ in Pegasus-kai_STATE_DIR", () => {
    const env = { HOME: "/Users/test", Pegasus-kai_STATE_DIR: "~/Pegasus-kai-state" };
    expect(resolveGatewayStateDir(env)).toBe(path.resolve("/Users/test/Pegasus-kai-state"));
  });

  it("preserves Windows absolute paths without HOME", () => {
    const env = { Pegasus-kai_STATE_DIR: "C:\\State\\Pegasus-kai" };
    expect(resolveGatewayStateDir(env)).toBe("C:\\State\\Pegasus-kai");
  });
});
