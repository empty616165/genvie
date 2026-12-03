import type { ReferenceImage } from "@/types/image";

import type { CreationAttachment } from "./creation-assets";

export type CreationVideoImageMode = "frame_sequence" | "references";

export function creationVideoImageMode(input: { imageCount: number; videoCount: number; audioCount: number; supportsImageToVideo: boolean; interfaceType?: string }): CreationVideoImageMode {
    if (!input.imageCount || input.videoCount || input.audioCount || !input.supportsImageToVideo) return "references";
    // Seedance 2.5 明确拒绝首帧与普通参考图混用；多图时保留纯参考模式，
    // 由提示词锁定第一张图的主体身份。
    if (input.imageCount > 2 && input.interfaceType === "volcengine-ark-seedance-25") return "references";
    return "frame_sequence";
}

export function normalizeCreationVideoImageRoles<T extends ReferenceImage>(images: readonly T[], mode: CreationVideoImageMode): T[] {
    if (!images.length) return [];
    return images.map((image, index) => {
        const role: ReferenceImage["role"] = mode === "references" ? "reference" : index === 0 ? "first_frame" : index === 1 && images.length === 2 ? "last_frame" : "reference";
        return image.role === role ? image : { ...image, role };
    });
}

export function creationVideoIdentityInstruction(attachments: readonly CreationAttachment[], mode: CreationVideoImageMode) {
    const images = attachments.filter((attachment) => attachment.type.startsWith("image/"));
    if (!images.length) return "";
    const labels = images.map((image, index) => `图片${index + 1}${image.name ? `（${image.name.slice(0, 80)}）` : ""}`).join("、");
    const anchor = mode === "frame_sequence" ? "图片1同时是视频首帧和主体身份锚点" : "图片1是主体身份的第一依据";
    return `【视频主体锁定】${anchor}；${labels}共同指向同一主体。严格保持主体的类别、轮廓、结构、材质、颜色、纹理、比例和可见文字一致；除提示词明确要求外，不得新增或替换为其他商品、人物或物体。其余图片只能补充同一主体的视角、细节、动作、场景或风格，不能覆盖主体身份。`;
}
