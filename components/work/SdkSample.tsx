import type { Locale } from '@/lib/routes';

const caption = {
  fr: 'Instrumenter un agent, d’après la documentation du SDK.',
  en: 'Instrumenting an agent, from the SDK documentation.',
};

// Extrait du README du SDK (dépôt AgentsOPS, sdk/README.md).
const code = `from agentops import AgentOps

client = AgentOps()

with client.trace(agent_name="research-agent", input={"q": "..."}) as trace:
    with trace.span("web_search", kind="tool_call", input={"query": "..."}) as span:
        span.set_output({"results": []})

    trace.llm_call(
        "summarize", "anthropic", "...", input_tokens=812, output_tokens=240, latency_ms=1310
    )
    trace.set_output({"answer": "..."})`;

export function SdkSample({ locale }: { locale: Locale }) {
  return (
    <figure className="mt-9">
      <pre tabIndex={0} aria-label={caption[locale]} className="overflow-x-auto bg-deep p-6 font-mono text-[14px] leading-[1.65] text-white">
        <code>{code}</code>
      </pre>
      <figcaption className="mt-3 text-[15px] text-ink-2">{caption[locale]}</figcaption>
    </figure>
  );
}
