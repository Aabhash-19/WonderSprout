import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ALL_PUBLIC_ROUTES = [
  "/",
  "/about",
  "/learning-approach",
  "/programmes",
  "/programmes/toddlers",
  "/programmes/play-group",
  "/programmes/pre-nursery",
  "/programmes/nursery",
  "/programmes/kindergarten",
  "/spaces",
  "/for-parents",
  "/updates",
  "/updates/inside-our-six-learning-pillars",
  "/privacy",
  "/terms",
  "/accessibility",
];

test.describe("WonderSprout complete site verification", () => {
  test("every public route loads cleanly without console, server, or image errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });
    page.on("response", (res) => {
      if (res.status() >= 500) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    for (const route of ALL_PUBLIC_ROUTES) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `Status check for ${route}`).toBe(200);

      const h1Count = await page.locator("h1").count();
      expect(h1Count, `Expected single H1 on ${route}`).toBe(1);

      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => {
            const style = window.getComputedStyle(img);
            return style.display !== "none" && img.complete && img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);

    // Contact route removed cleanly per owner feedback
    const contactRes = await page.request.get("/contact");
    expect(contactRes.status()).toBe(404);
  });

  test("landing page & about page show founders, maps link, play time sessions, and no draft/caption labels", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const homeText = await page.locator("body").innerText();
    expect(homeText).not.toMatch(/Planned Studio Environment/i);
    expect(homeText).not.toMatch(/Planned Studio Facade/i);
    expect(homeText).not.toMatch(/Interior design visualisation/i);
    expect(homeText).not.toMatch(/draft studio address/i);
    expect(homeText).not.toMatch(/TURNSTILE_DEV_BYPASS/i);
    expect(homeText).not.toMatch(/NEXT_PUBLIC_/i);
    expect(homeText).not.toMatch(/Open in Google Maps/i);
    expect(homeText).toMatch(/Play Time Sessions/i);

    const mapsLinksHome = page.locator(
      'a[href*="google.com/maps/place/WonderSprout"]'
    );
    expect(await mapsLinksHome.count()).toBeGreaterThanOrEqual(2);

    // Verify Google Maps link opens a new tab to the WonderSprout listing
    const [mapsPopup] = await Promise.all([
      page.context().waitForEvent("page"),
      mapsLinksHome.first().click(),
    ]);
    expect(mapsPopup.url()).toContain("google.com/maps");
    await mapsPopup.close();

    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.getByText("Ruma Mazumdar")).toBeVisible();
    await expect(page.getByText("Prashant Nerkar")).toBeVisible();
    await expect(page.getByText(/Diploma in Pharmacy \(D\.Pharm\)/i)).toBeVisible();
    await expect(
      page.locator('a[href*="google.com/maps/place/WonderSprout"]').first()
    ).toBeVisible();

    // Verify high-res founder portraits remain crisp after full reload
    await page.reload({ waitUntil: "networkidle" });
    const leadershipImgs = page.locator("#leadership img");
    const count = await leadershipImgs.count();
    const portraitWidths: number[] = [];
    for (let i = 0; i < count; i++) {
      const img = leadershipImgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect
        .poll(async () =>
          img.evaluate((el) => (el as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(500);
      portraitWidths.push(
        await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)
      );
    }
    expect(portraitWidths).toEqual([887, 1000]);
  });

  test("XML sitemap and robots.txt are generated cleanly", async ({ request }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/programmes/toddlers");
    expect(sitemapXml).toContain("/spaces");
    expect(sitemapXml).not.toContain("/contact");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /studio");
    expect(robotsTxt).toContain("Disallow: /api/");
  });

  test("zero horizontal overflow across 320px to 1440px viewports", async ({
    page,
  }) => {
    const widths = [320, 360, 390, 768, 1024, 1280, 1440];
    const checkRoutes = ["/", "/about", "/programmes", "/spaces", "/for-parents"];

    for (const width of widths) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of checkRoutes) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
          );
        });
        expect(
          overflow,
          `Horizontal overflow detected on ${route} at ${width}px`
        ).toBe(false);
      }
    }
  });

  test("interactive controls: mobile menu, play time session selector, spaces lightbox & FAQ accordion", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuTrigger = page.getByRole("button", { name: /navigation menu/i });
    await menuTrigger.click();
    await expect(
      page.getByRole("dialog", { name: /explore wondersprout/i })
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /explore wondersprout/i })
    ).toBeHidden();

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/programmes");
    const secondTab = page.getByRole("tab", { name: /9:30 AM - 11:30 AM/i });
    await secondTab.click();
    await expect(secondTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", { name: /9:30 AM - 11:30 AM \(IST\)/i })
    ).toBeVisible();

    await page.goto("/spaces");
    await page.getByRole("button", { name: "Active Play" }).click();
    const inspectBtn = page
      .getByRole("button", { name: /inspect space/i })
      .first();
    await inspectBtn.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(inspectBtn).toBeFocused();

    await page.goto("/for-parents");
    const firstQuestion = page.getByRole("button", {
      name: /what age groups does wondersprout welcome/i,
    });
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
    await firstQuestion.focus();
    await page.keyboard.press("Enter");
    await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  });

  test("complete admissions journey: homepage -> programme -> prefilled homepage form -> validation error -> valid submission", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /explore programmes/i }).first().click();
    await expect(page).toHaveURL(/\/programmes$/);

    await page.getByRole("link", { name: /explore toddlers/i }).click();
    await expect(page).toHaveURL(/\/programmes\/toddlers$/);

    await page.getByRole("link", { name: /enquire now for toddlers/i }).click();
    await expect(page).toHaveURL(/\/\?programme=Toddlers.*#enquire/);

    await expect(page.getByLabel(/programme interest/i)).toHaveValue("Toddlers");

    await page.getByLabel(/parent \/ guardian name/i).fill("Meera Joshi");
    await page.getByLabel(/phone or whatsapp number/i).fill("1234");
    await page.getByRole("button", { name: /enquire now/i }).click();

    await expect(
      page.getByText(/please enter a valid 10-digit indian mobile number/i)
    ).toBeVisible();
    await expect(page.getByLabel(/parent \/ guardian name/i)).toHaveValue(
      "Meera Joshi"
    );

    const uniquePhone = `98${Math.floor(10000000 + Math.random() * 89999999)}`;
    await page.getByLabel(/phone or whatsapp number/i).fill(uniquePhone);
    await page
      .getByLabel(/questions or visit request/i)
      .fill("Looking to arrange a visit next Tuesday.");
    await page.getByLabel(/i confirm i am a parent or guardian/i).check();
    await page.getByRole("button", { name: /enquire now/i }).click();

    await expect(
      page.getByRole("heading", { name: /thank you — your enquiry is with us/i })
    ).toBeVisible();
    await expect(page.getByText(/WS-[A-F0-9]{6}/)).toBeVisible();
  });

  test("WCAG 2.2 AA accessibility scan passes with zero critical/serious violations", async ({
    page,
  }) => {
    const a11yRoutes = ["/", "/about", "/programmes", "/spaces", "/for-parents"];
    for (const route of a11yRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations,
        `WCAG violations on ${route}: ${JSON.stringify(results.violations)}`
      ).toEqual([]);
    }
  });

  test("Google Analytics 4 (G-FY27SPDTGW) loads asynchronously once without GTM or duplicate tags across routes", async ({
    page,
  }) => {
    const gaCollectHits: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("google-analytics.com/g/collect")) {
        gaCollectHits.push(url);
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });

    const initialCheck = await page.evaluate(() => {
      const gaScripts = Array.from(
        document.querySelectorAll('script[src*="googletagmanager.com/gtag/js"]')
      );
      const gtmScripts = Array.from(
        document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]')
      );
      const dl = (window.dataLayer || []).map((entry) => Array.from(entry as ArrayLike<unknown>));
      const configCalls = dl.filter(
        (args) => args[0] === "config" && args[1] === "G-FY27SPDTGW"
      );
      const consentCalls = dl.filter((args) => args[0] === "consent");

      return {
        gaScriptCount: gaScripts.length,
        gaSrc: gaScripts[0]?.getAttribute("src") || "",
        isAsyncOrDefer:
          Boolean((gaScripts[0] as HTMLScriptElement | undefined)?.async) ||
          Boolean((gaScripts[0] as HTMLScriptElement | undefined)?.defer),
        gtmScriptCount: gtmScripts.length,
        configCount: configCalls.length,
        consentCalls,
      };
    });

    expect(initialCheck.gaScriptCount).toBe(1);
    expect(initialCheck.gaSrc).toBe(
      "https://www.googletagmanager.com/gtag/js?id=G-FY27SPDTGW"
    );
    expect(initialCheck.isAsyncOrDefer).toBe(true);
    expect(initialCheck.gtmScriptCount).toBe(0);
    expect(initialCheck.configCount).toBe(1);
    expect(initialCheck.consentCalls[0]?.[2]).toMatchObject({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    const initialCollectCount = gaCollectHits.length;

    // Navigate across client-side routes using Next.js <Link> (works on both desktop & mobile viewports)
    await page.getByRole("link", { name: /explore programmes/i }).first().click();
    await expect(page).toHaveURL(/\/programmes$/);
    await page.waitForTimeout(400);

    await page.locator("footer").getByRole("link", { name: /about wondersprout/i }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    await page.waitForTimeout(400);

    const afterNavCheck = await page.evaluate(() => {
      const gaScripts = document.querySelectorAll(
        'script[src*="googletagmanager.com/gtag/js"]'
      );
      const dl = (window.dataLayer || []).map((entry) => Array.from(entry as ArrayLike<unknown>));
      const configCalls = dl.filter(
        (args) => args[0] === "config" && args[1] === "G-FY27SPDTGW"
      );
      return {
        gaScriptCount: gaScripts.length,
        configCount: configCalls.length,
      };
    });

    expect(afterNavCheck.gaScriptCount).toBe(1);
    expect(afterNavCheck.configCount).toBe(1);

    // If online, verify GA4 hits use G-FY27SPDTGW with zero duplicate page_view calls
    if (initialCollectCount > 0) {
      expect(gaCollectHits.every((u) => u.includes("tid=G-FY27SPDTGW"))).toBe(true);
      const initialPageViews = gaCollectHits
        .slice(0, initialCollectCount)
        .filter((u) => u.includes("en=page_view"));
      expect(initialPageViews.length).toBeLessThanOrEqual(1);

      const navHits = gaCollectHits.slice(initialCollectCount);
      const pageViewHits = navHits.filter((u) => u.includes("en=page_view"));
      expect(pageViewHits.length).toBeLessThanOrEqual(2);
    }
  });
});
