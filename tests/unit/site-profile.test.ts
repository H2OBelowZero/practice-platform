import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("deployment practice profile", () => {
  it("publishes clinic routes and details from one profile", async () => {
    vi.stubEnv("PRACTICE_SITE", "nkala");
    vi.stubEnv("PRACTICE_SITE_NOINDEX", "false");
    vi.stubEnv("APP_URL", "https://clinic.example.test/");
    const { SITE, CONTACT } = await import("@/lib/site");
    const { practiceSchema, languageAlternates } = await import("@/lib/seo");
    const { default: sitemap } = await import("@/app/sitemap");
    expect(SITE.practitioner).toBe("Zusiphe Nkala");
    expect(CONTACT.phone).toBeUndefined();
    expect(CONTACT.whatsApp).toBeUndefined();
    expect(practiceSchema()).toMatchObject({ address: { streetAddress: "18 Menton Road" } });
    expect(languageAlternates("/languages").languages).toMatchObject({ "zu-ZA": "/languages/isizulu", "xh-ZA": "/languages/isixhosa" });
    for (const path of ["/practices/child-and-play-therapy", "/languages/isixhosa", "/fees", "/referrals"]) {
      expect(sitemap()).toContainEqual({ url: `https://clinic.example.test${path}` });
    }
  });

  it("keeps the example separate from client identity and search listings", async () => {
    vi.stubEnv("PRACTICE_SITE", "example");
    vi.stubEnv("PRACTICE_SITE_NOINDEX", "false");
    const { SITE } = await import("@/lib/site");
    const { practiceSchema } = await import("@/lib/seo");
    const { default: sitemap } = await import("@/app/sitemap");
    const { default: manifest } = await import("@/app/manifest");
    const { default: robots } = await import("@/app/robots");
    expect(manifest()).toMatchObject({ name: "Example Practice", theme_color: SITE.palette.dark });
    expect(SITE.portrait).toBeUndefined();
    expect(SITE.guides).toEqual([]);
    expect(practiceSchema()).not.toHaveProperty("address");
    expect(sitemap()).toEqual([]);
    expect(robots().rules).toMatchObject({ disallow: "/" });
  });

  it("fails a misspelled profile instead of serving another practice", async () => {
    vi.stubEnv("PRACTICE_SITE", "constructor");
    await expect(import("@/lib/site")).rejects.toThrow("Unknown PRACTICE_SITE");
  });
});
