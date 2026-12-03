import { expect, test } from "@playwright/test";

// M0 완료 기준: 빈 앱 셸이 뜬다.
test.describe("앱 셸", () => {
  test("홈 화면과 제목이 보인다", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("나루스페이스");
    await expect(page.getByRole("heading", { level: 1, name: "나루스페이스" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "최근 본 페이지" })).toBeVisible();
  });

  test("데스크톱은 사이드바가 항상 보인다", async ({ page, isMobile }) => {
    test.skip(isMobile, "데스크톱 전용");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "사이드바" });
    await expect(nav).toBeVisible();
    await expect(nav).toHaveCSS("width", "260px");
    await expect(page.getByRole("button", { name: "메뉴 열기" })).toBeHidden();
  });

  test("모바일은 메뉴 버튼으로 서랍을 열고 닫는다", async ({ page, isMobile }) => {
    test.skip(!isMobile, "모바일 전용");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "사이드바" })).toBeHidden();

    await page.getByRole("button", { name: "메뉴 열기" }).click();
    const drawer = page.getByRole("dialog", { name: "메뉴" });
    await expect(drawer.getByRole("navigation", { name: "사이드바" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });

  test("가로 스크롤이 생기지 않는다", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
