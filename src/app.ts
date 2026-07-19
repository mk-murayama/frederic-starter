import type { FredericContext } from "@frederic/sdk";

export async function run(context: FredericContext, input: { readonly prompt: string }) {
  const response = await context.models.invoke({ model: "default", input: input.prompt });
  await context.events.emit({ type: "app.completed", data: { traceId: context.execution.traceId } });
  return { output: response.output };
}
