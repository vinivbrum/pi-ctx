import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";

const SmartReadParams = Type.Object({
  path: Type.String({ description: "Path to the file to read (relative or absolute)" }),
  mode: Type.Optional(Type.Union([
    Type.Literal("auto"),
    Type.Literal("full"),
    Type.Literal("map"),
    Type.Literal("signatures"),
    Type.Literal("diff"),
    Type.Literal("aggressive"),
    Type.Literal("entropy"),
  ])),
  fresh: Type.Optional(Type.Boolean({ description: "Bypass any cached snapshot and force a full recalculation" })),
});

export default function (pi: ExtensionAPI) {
  pi.registerTool({
    name: "smart_read",
    label: "smart_read",
    description:
      "Lean-ctx inspired adaptive file reader. Chooses or applies a mode such as auto, full, map, signatures, diff, aggressive, or entropy to reduce context cost while preserving useful structure.",
    parameters: SmartReadParams,
    async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
      const requestedMode = params.mode ?? "auto";
      return {
        content: [{
          type: "text",
          text:
            `smart_read scaffold ready\n\n` +
            `cwd: ${ctx.cwd}\n` +
            `path: ${params.path}\n` +
            `mode: ${requestedMode}\n` +
            `fresh: ${params.fresh ? "true" : "false"}\n\n` +
            `Next step: implement adaptive mode selection, file analysis, and cached snapshots.`,
        }],
        details: {
          scaffold: true,
          path: params.path,
          mode: requestedMode,
          fresh: !!params.fresh,
        },
      };
    },
  });
}
