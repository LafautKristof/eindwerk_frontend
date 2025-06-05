// utils/color.ts
export function hexToRGBA(hex: string, alpha: number) {
    // Zorg dat het hex zonder ‘#’ is
    const sanitized = hex.replace(/^#/, "");
    // Ondersteun zowel 3-digit (#abc) als 6-digit (#aabbcc)
    const bigint = parseInt(
        sanitized.length === 3
            ? sanitized
                  .split("")
                  .map((c) => c + c)
                  .join("")
            : sanitized,
        16
    );
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
