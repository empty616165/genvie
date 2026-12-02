import { expect, test } from "bun:test";

import { emptyEcommerceDraft, type EcommercePlanImage } from "../src/services/api/ecommerce";
import { commerceImagePrompt, commerceImageReferences, commercePlanningPayload } from "../src/pages/ecommerce/workflow";

test("e-commerce image prompts map attached references to explicit product and style roles", () => {
    const draft = {
        ...emptyEcommerceDraft(),
        productName: "米白陶瓷杯",
        imageType: "scene",
        count: 1,
        noText: true,
        imageModel: "image-model",
        referenceMode: "style" as const,
        references: [
            { resourceId: "product-detail", role: "detail" as const },
            { resourceId: "product-main", role: "primary" as const },
        ],
        layoutReferences: [{ resourceId: "layout-reference", role: "style" as const }],
    };
    const image: EcommercePlanImage = {
        id: "image-1",
        imageType: "scene",
        platform: "taobao",
        language: "zh-CN",
        goal: "展示真实商品",
        theme: "清晨餐桌",
        composition: "三分之二侧视，商品居中",
        mainVisual: "米白陶瓷杯",
        verifiedClaims: "",
        copy: "",
        lighting: "柔和窗光",
        fidelity: "严格保留商品外观",
        prompt: "把商品放在真实早餐场景中",
        negativePrompt: "",
        imageModel: "image-model",
        ratio: "1:1",
        resolution: "1k",
    };
    const references = commerceImageReferences(draft, image, 0, false);
    const prompt = commerceImagePrompt(draft, image, "杯身有弧形杯柄", "米白与陶土橙", { size: "1:1" }, references);

    expect(references.map((reference) => reference.resourceId)).toEqual(["product-main", "product-detail", "layout-reference"]);
    expect(commercePlanningPayload(draft, 3).referenceImages.map((reference) => reference.id)).toEqual(["product-main", "product-detail", "layout-reference"]);
    expect(prompt).toContain("图片1（商品主图");
    expect(prompt).toContain("图片2（同一商品的细节图");
    expect(prompt).toContain("图片3（版式与风格参考");
    expect(prompt).toContain("风格/竞品图不得替换当前商品");
    expect(prompt.indexOf("图片1（商品主图")).toBeLessThan(prompt.indexOf("图片3（版式与风格参考"));
});
