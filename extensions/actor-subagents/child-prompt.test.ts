import { test } from "node:test";
import assert from "node:assert/strict";
import { agentSystemPrompt } from "./agent-system-prompt.ts";
import { childPromptOptions } from "./child-prompt.ts";

test("childPromptOptions never replaces pi's system prompt", () => {
	// A systemPromptOverride makes pi drop its default tools and guidelines sections, and the
	// guidelines are where extensions' promptGuidelines land.
	const options = childPromptOptions("worker", "Be brief.", "main");
	assert.deepEqual(Object.keys(options), ["appendSystemPromptOverride"]);
});

test("childPromptOptions keeps discovered append prompts and adds the agent preamble last", () => {
	const { appendSystemPromptOverride } = childPromptOptions("worker", "Be brief.", "lead");
	assert.deepEqual(appendSystemPromptOverride(["FROM APPEND_SYSTEM.md"]), [
		"FROM APPEND_SYSTEM.md",
		agentSystemPrompt("worker", "Be brief.", "lead"),
	]);
	assert.deepEqual(appendSystemPromptOverride([]), [
		agentSystemPrompt("worker", "Be brief.", "lead"),
	]);
});
