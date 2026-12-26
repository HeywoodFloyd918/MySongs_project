// Бэкенд хранит цвет плейлиста строкой "r, g, b" (удобно подставлять в rgba(...)),
// а <input type="color"> работает с hex — конвертируем туда и обратно

export const rgbStringToHex = (rgb: string): string => {
    const channels = rgb.split(",").map((channel) => Number(channel.trim()))
    if (channels.length !== 3 || channels.some((c) => Number.isNaN(c))) return "#000000"
    return "#" + channels
        .map((c) => Math.min(255, Math.max(0, c)).toString(16).padStart(2, "0"))
        .join("")
}

export const hexToRgbString = (hex: string): string => {
    const value = hex.replace("#", "")
    const r = parseInt(value.slice(0, 2), 16)
    const g = parseInt(value.slice(2, 4), 16)
    const b = parseInt(value.slice(4, 6), 16)
    return `${r}, ${g}, ${b}`
}
