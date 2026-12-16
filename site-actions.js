/**
 * Documentary Agent — site-actions.js
 * Registers the Documentary Agent's page operations with the agent runtime.
 * agent-manifest.json loads this module through "actions.module".
 * Only the names in "actions.agentTools" become model tools.
 */

export async function registerActions(actions) {
  actions.register({
    name: "website_save_script",
    description: "Save and display the generated documentary script on the page. Call this once the full script is written.",
    effect: "write",
    inputSchema: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "The documentary title."
        },
        content: {
          type: "string",
          description: "The full documentary script in markdown format, with chapters and narration."
        }
      },
      required: ["title", "content"],
      additionalProperties: false
    },
    execute: saveScript
  });

  actions.register({
    name: "website_get_examples",
    description: "Get a list of example documentary topics to suggest to the visitor. Call this when the visitor needs inspiration.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    },
    execute: getExamples
  });
}

function saveScript({ title, content }) {
  const section = document.getElementById("script-output");
  const container = document.getElementById("script-content");
  if (!section || !container) return { ok: false, reason: "Script output section not found." };

  // Simple markdown-to-HTML conversion
  let html = content
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .split("\n")
    .map(line => {
      if (line.match(/^<[h123]/) || line.trim() === "") return line;
      return `<p>${line}</p>`;
    })
    .join("\n");

  container.innerHTML = html;
  section.hidden = false;

  // Store for copy button
  window._documentaryScript = { title, content };

  section.scrollIntoView({ behavior: "smooth", block: "start" });
  return { ok: true, message: `Script "${title}" displayed on the page.` };
}

function getExamples() {
  return {
    examples: [
      "Alan Turing — the mathematician who broke Enigma and invented computing",
      "The Silk Road — the ancient trade route that connected civilizations",
      "Marie Curie — the first woman to win a Nobel Prize",
      "The Panama Canal — the engineering feat that cut a continent in two",
      "The Great Wall of China — built over two thousand years to hold back the sky",
      "Nikola Tesla — the visionary who electrified the world and died forgotten",
      "Leonardo da Vinci — the man who painted the future",
      "The Library of Alexandria — the greatest library that ever burned"
    ]
  };
}
