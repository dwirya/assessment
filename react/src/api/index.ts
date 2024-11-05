import { faker } from "@faker-js/faker"

type PositionEvent = {
    id: string
    vehicleId: string
    longitude: number
    latitude: number
    speed: number
}

type VehicleStreamConfig = {
    vehicleId: string
    numPoints: number
    delayMillis: number
}

function mockStream(config: VehicleStreamConfig): PositionEvent[] {
    const events: PositionEvent[] = []
    for (let i = 0; i < config.numPoints; i++) {
        events.push({
            id: faker.string.nanoid(),
            vehicleId: config.vehicleId,
            longitude: faker.location.longitude(),
            latitude: faker.location.latitude(),
            speed: faker.number.float({ min: 0, max: 150, fractionDigits: 2 })
        })
    }
    return events
}

const _testConfig: VehicleStreamConfig = {
    vehicleId: "matchatruck",
    numPoints: 5000,
    delayMillis: 1
}
const _testStream = mockStream(_testConfig)

class PositionEventStream implements AsyncIterable<PositionEvent> {
    private events: PositionEvent[]
    private delayMillis: number

    constructor(events: PositionEvent[], delayMillis: number) {
        this.events = events
        this.delayMillis = delayMillis
    }

    async *[Symbol.asyncIterator](): AsyncIterator<PositionEvent> {
        for (let i = 0; i < this.events.length; i++) {
            await new Promise(resolve => setTimeout(resolve, this.delayMillis))
            yield this.events[i]
        }
    }
}

interface Service {
    // Returns min & max cursor
    get range(): [number, number]

    // Gets an async iterable of a static stream (for the purpose of this exercise)
    // When the start & end offsets are not set, they default to the whole stream
    // When only the start offset is set, stream will start from that offset and go till the end
    // When only the end offset is set, stream will start from beginning and go till that offset
    points(start?: number, end?: number): AsyncIterable<PositionEvent>
}

class Gateway implements Service {
    get range(): [number, number] {
        return [0, _testStream.length]
    }

    points(start = 0, end = _testStream.length): AsyncIterable<PositionEvent> {
        return new PositionEventStream(_testStream.slice(start, end), _testConfig.delayMillis)
    }
}

export { Gateway }
export type { PositionEvent, Service }
