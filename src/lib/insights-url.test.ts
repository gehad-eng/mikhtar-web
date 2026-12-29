import { describe, expect, it } from "vitest";
import { hashRouteUrl } from "./insights-url";

describe("hashRouteUrl", () => {
  it("promotes the hash route to the path", () => {
    expect(hashRouteUrl("https://gehad-eng.github.io/mikhtar-web/#/lessons/R3")).toBe(
      "https://gehad-eng.github.io/mikhtar-web/lessons/R3",
    );
  });

  it("keeps the route's query string", () => {
    expect(hashRouteUrl("https://gehad-eng.github.io/mikhtar-web/#/lessons/R3?variant=v2")).toBe(
      "https://gehad-eng.github.io/mikhtar-web/lessons/R3?variant=v2",
    );
  });

  it("maps the home route to the root", () => {
    expect(hashRouteUrl("https://gehad-eng.github.io/mikhtar-web/#/")).toBe("https://gehad-eng.github.io/mikhtar-web/");
  });

  it("leaves URLs without a hash route alone", () => {
    expect(hashRouteUrl("https://gehad-eng.github.io/mikhtar-web/")).toBe("https://gehad-eng.github.io/mikhtar-web/");
    expect(hashRouteUrl("https://gehad-eng.github.io/mikhtar-web/#main")).toBe(
      "https://gehad-eng.github.io/mikhtar-web/#main",
    );
  });

  it("returns something that is not a URL unchanged", () => {
    expect(hashRouteUrl("not a url")).toBe("not a url");
  });
});
