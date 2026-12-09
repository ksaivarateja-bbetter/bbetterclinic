import { afterEach, describe, expect, it } from "vitest";
import { googleTagScript } from "@/lib/google-tag";

function run(ids: string[], hasGtm = false) {
  const script = googleTagScript(ids, hasGtm)[0];
  if (script) new Function("window", "document", script.children)(window, document);
}

afterEach(() => {
  delete window.gtag;
  delete window.dataLayer;
  document.head.querySelectorAll('script').forEach((script) => script.remove());
});

describe("global Google tag", () => {
  it("initializes once with one async head loader and one config per ID", () => {
    run(["G-TEST123", "G-TEST123"]);
    run(["G-TEST123"]);
    const loaders = document.head.querySelectorAll('script[src*="/gtag/js"]');
    expect(loaders).toHaveLength(1);
    expect((loaders[0] as HTMLScriptElement).async).toBe(true);
    const commands = (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
    expect(commands.filter((entry) => entry[0] === "config")).toEqual([["config", "G-TEST123", { anonymize_ip: true }]]);
    expect(commands.filter((entry) => entry[0] === "js")).toHaveLength(1);
  });

  it("preserves existing gtag, queue, Analytics IDs and Ads conversion events", () => {
    const queue: unknown[] = [["config", "AW-12345"], ["event", "conversion", { send_to: "AW-12345/test" }]];
    const existing = (...args: unknown[]) => queue.push(args);
    window.dataLayer = queue;
    window.gtag = existing;
    const loader = document.createElement("script");
    loader.src = "https://www.googletagmanager.com/gtag/js?id=AW-12345";
    document.head.appendChild(loader);
    run(["AW-12345", "G-OLD123", "G-NEW123"]);
    expect(window.gtag).toBe(existing);
    expect(window.dataLayer).toBe(queue);
    expect(queue).toContainEqual(["event", "conversion", { send_to: "AW-12345/test" }]);
    expect(queue.filter((entry) => (entry as unknown[])[0] === "config")).toHaveLength(3);
    expect(document.head.querySelectorAll('script')).toHaveLength(1);
  });

  it("does not add GTM or a second loader when existing GTM supplies it", () => {
    run(["G-TEST123"], true);
    expect(document.head.querySelectorAll('script')).toHaveLength(0);
    expect(window.dataLayer).toHaveLength(2);
  });

  it("does not inject invalid IDs", () => {
    expect(googleTagScript(["", "<script>"])).toEqual([]);
  });

  it("initializes the gtag queue without a second loader when only GTM is installed", () => {
    run([], true);
    expect(document.head.querySelectorAll("script")).toHaveLength(0);
    expect(typeof window.gtag).toBe("function");
    const commands = (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
    expect(commands.filter((entry) => entry[0] === "js")).toHaveLength(1);
    expect(commands.filter((entry) => entry[0] === "config")).toHaveLength(0);
  });
});
