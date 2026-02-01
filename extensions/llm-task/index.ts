import type { Pegasus-kaiPluginApi } from "../../src/plugins/types.js";
import { createLlmTaskTool } from "./src/llm-task-tool.js";

export default function register(api: Pegasus-kaiPluginApi) {
  api.registerTool(createLlmTaskTool(api), { optional: true });
}
