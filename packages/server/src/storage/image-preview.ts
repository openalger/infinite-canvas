import sharp from "sharp";

export const IMAGE_PREVIEW_MAX_EDGE = 768;
export const IMAGE_PREVIEW_QUALITY = 92;

/** 生成高质量 WebP 预览图：长边不超过 768，保留原比例，透明通道保持不变。 */
export async function createImagePreview(input: Buffer) {
    const { data } = await sharp(input, { failOn: "none", animated: false })
        .rotate()
        .resize({ width: IMAGE_PREVIEW_MAX_EDGE, height: IMAGE_PREVIEW_MAX_EDGE, fit: "inside", withoutEnlargement: true })
        .webp({ quality: IMAGE_PREVIEW_QUALITY, effort: 4, smartSubsample: true })
        .toBuffer({ resolveWithObject: true });
    return { data, mime: "image/webp" };
}
