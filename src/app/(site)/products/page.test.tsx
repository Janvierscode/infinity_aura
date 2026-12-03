import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ProductsPage from "./page";

vi.mock("@/lib/supabase/public", () => ({
  createPublicClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          order: async () => ({
            data: [
              { name: "Residence Desk", slug: "residence-desk", stage: "Prototype", overview: "Student housing operations." },
              { name: "ScopeSend", slug: "scopesend", stage: "Available", overview: "Client proposals." },
            ],
            error: null,
          }),
        }),
      }),
    }),
  }),
}));

async function renderCatalogue(params: { q?: string; stage?: string }) {
  return renderToStaticMarkup(await ProductsPage({ searchParams: Promise.resolve(params) }));
}

describe("product catalogue filters", () => {
  it("shows available products when a saved stage no longer exists", async () => {
    const html = await renderCatalogue({ stage: "Private Beta" });

    expect(html).toContain('href="/products/residence-desk"');
    expect(html).toContain('href="/products/scopesend"');
    expect(html).toContain("That stage is no longer available");
  });

  it("preserves a matching search query when the stage is stale", async () => {
    const html = await renderCatalogue({ q: "housing", stage: "Private Beta" });

    expect(html).toContain('href="/products/residence-desk"');
    expect(html).not.toContain('href="/products/scopesend"');
    expect(html).toContain('value="housing"');
  });

  it("still applies a valid stage and a matching query together", async () => {
    const html = await renderCatalogue({ q: "HOUSING", stage: "Prototype" });

    expect(html).toContain('href="/products/residence-desk"');
    expect(html).not.toContain('href="/products/scopesend"');
    expect(html).not.toContain("That stage is no longer available");
  });

  it("keeps a valid filter selected when there are genuinely no matches", async () => {
    const html = await renderCatalogue({ q: "housing", stage: "Available" });

    expect(html).toContain("No products match these filters.");
    expect(html).toContain("Clear filters");
  });
});
