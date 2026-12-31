import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const readProjectFile = (relative: string) => readFileSync(new URL(`../${relative}`, import.meta.url), "utf8");

// 首页标题、描述、OG 和图标由后端按后台「站点及外观」替换（见
// backend/internal/handler/site_index.go）。静态 HTML 保留品牌中性的空图标，
// 避免首屏闪出内置 Logo 或请求不存在的 /favicon.ico；前端解析外观后再写入真实图标。
// 后端渲染给爬虫的元数据块仍使用可抓取的真实图标。
describe("app icon bootstrap", () => {
    const indexHtml = readProjectFile("index.html");
    const appearanceStore = readProjectFile("src/stores/use-appearance-store.ts");

    test("index.html keeps a neutral placeholder icon inside the metadata block", () => {
        expect(indexHtml).toContain('<link rel="icon" href="data:," />');
        expect(indexHtml).toContain("<!--site-metadata:start-->");
        expect(indexHtml).toContain("<!--site-metadata:end-->");
        expect(indexHtml).not.toContain('rel="icon" href="/favicon.ico"');
        expect(indexHtml).not.toContain('rel="icon" href="/favicon-32x32.png"');
        expect(indexHtml).not.toContain('rel="apple-touch-icon"');
    });

    test("the static default never points at the runtime brand logo", () => {
        expect(indexHtml).not.toContain('href="/logo.svg"');
    });

    test("the appearance store keeps writing the configured brand icon", () => {
        expect(appearanceStore).toContain('link[rel~="icon"]');
        expect(appearanceStore).toContain("favicon.href = appearanceLogoURL(");
        expect(appearanceStore).toContain('favicon.removeAttribute("type")');
        expect(appearanceStore).toContain('favicon.removeAttribute("sizes")');
    });
});
