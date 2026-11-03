/**
 * How a child's agent preamble reaches pi's resource loader.
 *
 * The preamble is APPENDED to pi's own system prompt, so a child sees the same global prompt as
 * the foreground: pi's default preamble (or a discovered SYSTEM.md), tools and guidelines
 * sections, docs pointer and APPEND_SYSTEM.md. A systemPromptOverride would drop pi's tools and
 * guidelines sections, and the guidelines section is where extensions' promptGuidelines land: a
 * child granted an extension through `childExtensions` would get its tools without the guidance
 * on when to use them. Project context and skills follow the addendum in pi's layout either way.
 */
import { agentSystemPrompt } from "./agent-system-prompt.ts";

export interface ChildPromptOptions {
	appendSystemPromptOverride: (base: string[]) => string[];
}

export function childPromptOptions(
	name: string,
	systemPrompt: string,
	spawnedBy: string,
): ChildPromptOptions {
	return {
		appendSystemPromptOverride: (base) => [...base, agentSystemPrompt(name, systemPrompt, spawnedBy)],
	};
}
