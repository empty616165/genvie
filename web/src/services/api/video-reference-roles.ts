import type { ReferenceImage } from "@/types/image";

import type { RequestOptions } from "./video-contracts";

export type VideoImageRole = "first_frame" | "last_frame" | "reference_image";

export type ResolvedVideoImageReference = {
    image: ReferenceImage;
    role: VideoImageRole;
};

type VideoReferenceContext = {
    videoCount?: number;
    audioCount?: number;
};

/**
 * 判定解析后的参考图里是否存在显式首帧/尾帧。
 *
 * 与上游的 `hasExplicitVideoFrames(options)` 不同：这里只看最终 role，
 * 不看 `videoStartFrameNodeId` 等旧 metadata。造境刻意保留这个语义——
 * 全模态参考（`reference_to_video`）里显式标了首帧时，帧素材必须继续走
 * `image_urls`，不能被 `reference_image_urls` 覆盖掉。
 */
export function hasExplicitFrameRoles(plan: ResolvedVideoImageReference[]) {
    return plan.some(({ role }) => role === "first_frame" || role === "last_frame");
}

export function resolveVideoImageReferences(images: ReferenceImage[], options?: RequestOptions, context: VideoReferenceContext = {}): ResolvedVideoImageReference[] {
    const operation = options?.videoEditOperation?.trim();
    const startFrameId = options?.videoStartFrameNodeId?.trim();
    const endFrameId = options?.videoEndFrameNodeId?.trim();
    const hasExplicitFrameRole = images.some((image) => image.role === "first_frame" || image.role === "last_frame");
    // 显式 role 优先于“全模态参考”。只有旧 metadata 帧 ID 时仍按操作模式处理，
    // 避免全模态参考把历史帧标记误当成首帧。
    if (hasExplicitFrameRole) {
        return images.map((image) => {
            const role = image.id === startFrameId ? "first_frame" : image.id === endFrameId ? "last_frame" : image.role === "first_frame" || image.role === "last_frame" ? image.role : "reference_image";
            return { image, role };
        });
    }

    if (operation === "reference_to_video") {
        return images.map((image) => ({ image, role: "reference_image" }));
    }

    if (startFrameId || endFrameId) {
        return images.map((image) => ({
            image,
            role: image.id === startFrameId ? "first_frame" : image.id === endFrameId ? "last_frame" : "reference_image",
        }));
    }

    if (context.videoCount || context.audioCount) {
        return images.map((image) => ({ image, role: "reference_image" }));
    }

    // 传统创作页没有帧节点 ID：保留单图首帧、双图首尾帧的历史语义。
    return images.map((image, index) => ({
        image,
        role: index === 0 ? "first_frame" : index === 1 && images.length === 2 ? "last_frame" : "reference_image",
    }));
}
