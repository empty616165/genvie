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

export function resolveVideoImageReferences(images: ReferenceImage[], options?: RequestOptions, context: VideoReferenceContext = {}): ResolvedVideoImageReference[] {
    const operation = options?.videoEditOperation?.trim();
    const startFrameId = options?.videoStartFrameNodeId?.trim();
    const endFrameId = options?.videoEndFrameNodeId?.trim();
    const hasExplicitFrameRole = images.some((image) => image.role === "first_frame" || image.role === "last_frame");
    // 显式首尾帧优先于“全模态参考”。混合素材里已经指定了首帧时，不能因为
    // 还带了普通参考图就被覆盖成 reference_image。
    if (startFrameId || endFrameId || hasExplicitFrameRole) {
        return images.map((image) => {
            const role = image.id === startFrameId ? "first_frame" : image.id === endFrameId ? "last_frame" : image.role === "first_frame" || image.role === "last_frame" ? image.role : "reference_image";
            return { image, role };
        });
    }

    if (operation === "reference_to_video") {
        return images.map((image) => ({ image, role: "reference_image" }));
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
