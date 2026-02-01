import type { Pegasus-kaiPluginApi } from "Pegasus-kai/plugin-sdk";
import { emptyPluginConfigSchema } from "Pegasus-kai/plugin-sdk";
import { createDiagnosticsOtelService } from "./src/service.js";

const plugin = {
  id: "diagnostics-otel",
  name: "Diagnostics OpenTelemetry",
  description: "Export diagnostics events to OpenTelemetry",
  configSchema: emptyPluginConfigSchema(),
  register(api: Pegasus-kaiPluginApi) {
    api.registerService(createDiagnosticsOtelService());
  },
};

export default plugin;
