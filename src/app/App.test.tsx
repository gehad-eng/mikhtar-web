import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

// End to end through the real router, loaders and query client (only the network is faked).
// The first render waits for lazily loaded chunks, which a cold transform can make slow.
const LOAD = { timeout: 5000 };

// resetModules gives each test a fresh i18n instance: load its catalogues like main.tsx does.
async function loadApp(locale?: "en") {
  await (await import("@/i18n/i18n")).initI18n(locale);
  return (await import("./App")).App;
}
describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ overview: [], facts: [], entries: [] }))),
    );
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });

  it("opens a lesson from its URL and remembers a ticked step", async () => {
    window.location.hash = "#/lessons/02";
    const App = await loadApp("en");
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "An LED on the breadboard" }, LOAD),
    ).toBeTruthy();

    const first = screen.getAllByRole("checkbox")[0]!;
    await userEvent.click(first);
    expect(JSON.parse(localStorage.getItem("esp-ticks") ?? "{}")).toEqual({ "02-0": true });
    expect(localStorage.getItem("esp-lesson")).toBe('"02"');
  });

  it("shows a 404 for an unknown lesson", async () => {
    window.location.hash = "#/lessons/Z9";
    const App = await loadApp("en");
    render(<App />);
    expect(await screen.findByText("Nothing on this pin.", undefined, LOAD)).toBeTruthy();
  });

  it("opens on the labs map, with the last lesson one click away", async () => {
    localStorage.setItem("esp-lesson", '"02"');
    window.location.hash = "#/";
    const App = await loadApp("en");
    render(<App />);
    expect(await screen.findByRole("heading", { name: "All labs" }, LOAD)).toBeTruthy();
    expect(screen.getByText("Pick up where you left off")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Continue the lab/ }).getAttribute("href")).toBe(
      "#/lessons/02",
    );
  });

  it("always opens in Arabic and RTL, whatever language the browser or browser storage asks for", async () => {
    localStorage.setItem("esp-locale", '"fr"');
    window.location.hash = "#/lessons/02";
    const App = await loadApp();
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "ليد على لوحة التجارب (breadboard)" }, LOAD),
    ).toBeTruthy();
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.title).toBe("02 · أول دارة · مِخبَر | مختبر ESP32-S3 التفاعلي");
    expect(
      screen.getByText("مِخبَر — مبني على المشروع مفتوح المصدر esp-labs-web (رخصة MIT)"),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /مِخبَر/ }).getAttribute("href")).toBe("#/");
  });

  it("ignores an old shared ?lang= and never writes a language into in-app URLs", async () => {
    window.location.hash = "#/lessons/02?lang=fr";
    const App = await loadApp();
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "ليد على لوحة التجارب (breadboard)" }, LOAD),
    ).toBeTruthy();
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(localStorage.getItem("esp-locale")).toBeNull();

    await (await import("./router")).router.navigate("/lessons/01");
    await vi.waitFor(() => expect(window.location.hash).toBe("#/lessons/01"));
  });

  it("renders the labs map without a language switcher", async () => {
    window.location.hash = "#/";
    const App = await loadApp();
    render(<App />);
    expect(await screen.findByRole("heading", { name: "كل المختبرات" }, LOAD)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /اللغة/ })).toBeNull();
  });
});
