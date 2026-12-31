import { expect, test, type Page } from "@playwright/test";

const POST = "/blog/bailar-bachata-mayor-edad";
const TRACKER = "https://tracker.metricool.com/**";

/** Sustituye los servicios externos y anota a cuáles se llama. */
async function mockExternal(page: Page) {
  const calls: string[] = [];
  await page.route(/metricool\.com|google\.com/, (route) => {
    calls.push(new URL(route.request().url()).hostname);
    return route.fulfill({ contentType: "text/javascript", body: "" });
  });
  return calls;
}

test("no carga Metricool ni Google Maps sin permiso", async ({ page }) => {
  const calls = await mockExternal(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Rechazar" }).click();
  await expect(page.getByRole("button", { name: "Rechazar" })).toBeHidden();
  await page.getByRole("button", { name: "Mostrar el mapa" }).scrollIntoViewIfNeeded();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Rechazar" })).toBeHidden();
  expect(calls).toEqual([]);

  await page.getByRole("button", { name: "Mostrar el mapa" }).click();
  await expect.poll(() => calls).toContain("www.google.com");
});

test("carga Metricool al aceptar y deja de hacerlo al revocar", async ({ page }) => {
  const calls = await mockExternal(page);
  await page.goto("/");
  const loaded = page.waitForRequest(TRACKER);
  await page.getByRole("button", { name: "Aceptar" }).click();
  await loaded;

  await page.getByRole("button", { name: "Configurar cookies" }).click();
  const reloaded = page.waitForEvent("load");
  await page.getByRole("button", { name: "Rechazar" }).click();
  await reloaded;
  calls.length = 0;
  await expect(page.getByRole("button", { name: "Configurar cookies" })).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(calls).toEqual([]);
});

test("recuerda el idioma al recargar", async ({ page }) => {
  await mockExternal(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Rechazar" }).click();
  await page.getByRole("button", { name: "Menú" }).click();
  await page.getByRole("button", { name: "Deutsch" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/im Freien/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
});

test("un enlace al blog en inglés muestra también el menú en inglés", async ({ page }) => {
  await mockExternal(page);
  await page.goto(`${POST}?lang=en`);
  await page.getByRole("button", { name: "Reject" }).click();
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("link", { name: "How it works" })).toBeVisible();
});

test("el parámetro de idioma no rompe el blog ni sale de su carpeta", async ({ request }) => {
  expect((await request.get("/blog?lang=en&lang=de&tag=a&tag=b")).status()).toBe(200);
  expect((await request.get("/blog/README?lang=../..")).status()).toBe(404);
  expect((await request.get("/blog/..%2F..%2F..%2FREADME")).status()).toBe(404);

  const listing = await (await request.get("/blog?lang=../..")).text();
  expect(listing).toContain("Blog de Bachata");
  expect(listing).toContain(POST);
});

test("cada idioma del artículo tiene su URL canónica y está en el sitemap", async ({ page, request }) => {
  await mockExternal(page);
  await page.goto(`${POST}?lang=fr`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `https://www.bachataalairelibre.com${POST}?lang=fr`
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>https://www.bachataalairelibre.com${POST}?lang=fr</loc>`);
  expect(sitemap).not.toContain("#");
});

test("los iconos de la aplicación existen", async ({ request }) => {
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  for (const icon of manifest.icons) {
    expect((await request.get(icon.src)).status()).toBe(200);
  }
});

test("la galería se amplía y se cierra con el teclado", async ({ page }) => {
  await mockExternal(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Rechazar" }).click();
  await page.getByRole("button", { name: /Grupo de Bachata.*\(1\)/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("la portada no se desborda en horizontal", async ({ page }) => {
  await mockExternal(page);
  await page.goto("/");
  const extra = await page.evaluate(
    () => document.querySelector("main")!.scrollWidth - window.innerWidth
  );
  expect(extra).toBeLessThanOrEqual(0);
});

test("el menú del móvil tapa la página y lleva a cada sección", async ({ page }) => {
  await mockExternal(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Rechazar" }).click();
  await page.getByRole("button", { name: "Menú" }).click();

  const menu = page.locator("[data-mobile-menu]");
  const box = (await menu.boundingBox())!;
  expect(box.y + box.height).toBeCloseTo(page.viewportSize()!.height, 0);
  // Los botones flotantes quedan debajo del menú.
  const covered = await page
    .getByRole("button", { name: "Abrir chat de WhatsApp" })
    .evaluate((button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      const top = document.elementFromPoint(x + width / 2, y + height / 2);
      return !button.contains(top);
    });
  expect(covered).toBe(true);

  await menu.getByRole("link", { name: "Tarifas" }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator("#pricing")).toBeInViewport({ ratio: 0.3 });
});
