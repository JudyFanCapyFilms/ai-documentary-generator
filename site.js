/**
 * Documentary Agent — site.js
 * Boots the agent runtime in the page's assistant section.
 */
import { ChatFollow } from "./chat-follow.js";

const GREETING = "I can write a documentary script about any person, place, era, or idea that changed the world. Tell me your topic — or ask for some example suggestions.";

export class AssistantMount {
  static async start() {
    const status = document.getElementById("assistant-status");
    const siteBase = new URL("./", import.meta.url).href;

    // Wire example buttons before boot
    document.querySelectorAll(".example-topic").forEach(btn => {
      btn.addEventListener("click", () => {
        const topic = btn.dataset.topic;
        document.getElementById("assistant").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          const input = document.querySelector("#agent-app input[type=text], #agent-app textarea");
          if (input) {
            input.value = topic;
            input.focus();
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }, 400);
      });
    });

    // Wire copy button
    document.getElementById("copy-script")?.addEventListener("click", () => {
      const script = window._documentaryScript;
      if (script) {
        navigator.clipboard.writeText(script.content).then(() => {
          const btn = document.getElementById("copy-script");
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = "Copy Script"; }, 2000);
        });
      }
    });

    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });

      // Let the page scroll with new chat messages
      ChatFollow.start(document.querySelector("#agent-app"));

      const needsKey = !booted.engine.mockLLM
        && !booted.engine.publisherFundedLLM
        && (!booted.engine.byokKey || booted.engine.byokKey === "demo");

      if (status) {
        status.textContent = needsKey
          ? "Add your OpenRouter API key in AI model settings to begin."
          : "Assistant ready. Enter a topic to generate a documentary script.";
      }

      if (!needsKey) {
        // Inject our greeting once the first bot message renders
        setTimeout(() => {
          const first = document.querySelector("#ns-msgs .ns-msg.bot");
          if (first) first.textContent = GREETING;
        }, 600);
      }

      return booted.engine;
    } catch (err) {
      if (status) {
        status.textContent = "The assistant could not load. Please try refreshing.";
      }
      console.error("Documentary Agent boot failed:", err);
      return null;
    }
  }
}

await AssistantMount.start();
