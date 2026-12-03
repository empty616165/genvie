import { expect, test } from "bun:test";

import { creationVideoIdentityInstruction, creationVideoImageMode, normalizeCreationVideoImageRoles } from "../src/pages/create/creation-video";

const images = Array.from({ length: 4 }, (_, index) => ({ id: `cup-${index}`, name: `水杯${index + 1}.png`, type: "image/png", dataUrl: "" }));

test("创作页多图视频把第一张图固定为首帧，其余图作为同一主体参考", () => {
    const mode = creationVideoImageMode({ imageCount: 4, videoCount: 0, audioCount: 0, supportsImageToVideo: true, interfaceType: "volcengine-ark-video" });
    const normalized = normalizeCreationVideoImageRoles(images, mode);

    expect(mode).toBe("frame_sequence");
    expect(normalized.map((image) => image.role)).toEqual(["first_frame", "reference", "reference", "reference"]);
    expect(creationVideoIdentityInstruction(images, mode)).toContain("图片1同时是视频首帧和主体身份锚点");
    expect(creationVideoIdentityInstruction(images, mode)).toContain("水杯1.png");
    expect(creationVideoIdentityInstruction(images, mode)).toContain("不得新增或替换为其他商品");
});

test("不支持首帧或 Seedance 2.5 多图混合时使用纯参考模式", () => {
    expect(creationVideoImageMode({ imageCount: 4, videoCount: 0, audioCount: 0, supportsImageToVideo: false })).toBe("references");
    expect(creationVideoImageMode({ imageCount: 4, videoCount: 0, audioCount: 0, supportsImageToVideo: true, interfaceType: "volcengine-ark-seedance-25" })).toBe("references");
    expect(normalizeCreationVideoImageRoles(images, "references").every((image) => image.role === "reference")).toBe(true);
});

test("单图保留首帧，双图使用首尾帧，带辅助媒体时退回纯参考", () => {
    expect(normalizeCreationVideoImageRoles(images.slice(0, 1), "frame_sequence")[0]?.role).toBe("first_frame");
    expect(normalizeCreationVideoImageRoles(images.slice(0, 2), "frame_sequence").map((image) => image.role)).toEqual(["first_frame", "last_frame"]);
    expect(creationVideoImageMode({ imageCount: 4, videoCount: 1, audioCount: 0, supportsImageToVideo: true })).toBe("references");
});
