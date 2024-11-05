import type { Service, PositionEvent } from "../api"

type LiveStreamData = {
    points: PositionEvent[]
}

function useLiveStreamData(service: Service): LiveStreamData {
    return { points: [] }
}

export type { LiveStreamData }
export { useLiveStreamData }
