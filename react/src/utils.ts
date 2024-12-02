
/**
 * Converts latitude & longitude into slippy tile coordinates at a given zoom level
 * @param zoom zoom level
 * @param lat latitude
 * @param lng longitude
 * @returns [tileX, tileY, pointX, pointY]
 */
function slippyMvt(zoom: number, lat: number, lng: number): [number, number, number, number] {
    const shlZoom = 1 << zoom
    const x = shlZoom * ((lng + 180.0) / 360.0)
    const [xn, xoff] = slippyMvtOffset(x)

    const y1 = Math.tan(lat * Math.PI / 180)
    const y2 = 1.0 / Math.cos(lat * Math.PI / 180)
    const y = shlZoom * (1.0 - Math.log(y1 + y2) / Math.PI) / 2.0
    const [yn, yoff] = slippyMvtOffset(y)

    return [xn, yn, xoff, yoff]
}

function slippyMvtOffset(x: number): [number, number] {
    const n = Math.floor(x)
    const offset = Math.floor(4096.0 * (x - n))
    return [n, offset]
}

export { slippyMvt }
