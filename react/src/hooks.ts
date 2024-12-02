import type { PositionEvent } from "./harvest"
import { slippyMvt } from "./utils"

type Brakepoint = {
    tx: number // tile x
    ty: number // tile y
    px: number // offset x of point inside tile x & y
    py: number // offset y of point inside tile x & y

    timestamp: Date
    gforce: number // resultant magnitude of acceleration
    speed: number // speed to determine if gforce is acceleration / braking
}

type BrakepointData = {
    points: Brakepoint[]
}

// You may modify this function
function mapEventToPoint(zoom: number, pe: PositionEvent): Brakepoint {
    const [tx, ty, px, py] = slippyMvt(zoom, pe.position.latitude, pe.position.longitude)
    return {
        tx, ty, px, py,

        // TODO: insert correct values
        timestamp: new Date(),
        gforce: 0.0,
        speed: 0.0
    }
}

function useBrakepointData(zoom: number, events: PositionEvent[]): BrakepointData {
    // TODO: minimise number of points rendered
    return { points: events.map(pe => mapEventToPoint(zoom, pe)) }
}

export type { BrakepointData }
export { useBrakepointData }
