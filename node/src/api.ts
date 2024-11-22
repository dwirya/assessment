import { faker } from "@faker-js/faker"

namespace busdb {
    export type Acceleration = {
        x: number
        y: number
        z: number
    }
    
    export type Event = {
        id: number
        vehicleId: string
        routeNumber: number             // e.g. 500 goes to Top Ryde
        eventTimestamp: Date            // timestamp when event occurs
        ingestTimestamp: Date           // timestamp when event arrives in Bus DB
        lat: number                     // in degrees
        lng: number                     // in degrees
        speed: number                   // in kph
        accelerations: Acceleration[]   // list of acceleration observations between event delays
        occupancyLevel: number          // no. of people on the bus
        brand: string                   // company which manufactures this vehicle
        model: string                   // specific model of the vehicle
        outsideTemperature: number      // in Celcius
        insideTemperature: number       // in Celcius
    }

    export type PaginateResponse = {
        events: Event[]
        next?: Date
    }
    
    export class Service {
        private events: Event[]
        private batchSize: number

        constructor(batchSize: number, totalSize: number) {
            this.batchSize = batchSize
            this.events = this.populateEvents(totalSize)
        }

        private populateEvents(size: number): Event[] {
            const events: Event[] = []
            for (let i = 0; i < size; i++) {
                events.push({
                    id: i,
                    vehicleId: faker.vehicle.vin(),
                    routeNumber: faker.number.int(),
                    eventTimestamp: faker.date.anytime(),
                    ingestTimestamp: faker.date.anytime(),
                    lat: faker.location.latitude(),
                    lng: faker.location.longitude(),
                    speed: faker.number.float({ min: 0, max: 150, fractionDigits: 2 }),
                    accelerations: faker.helpers.uniqueArray(() => ({
                        x: faker.number.float(),
                        y: faker.number.float(),
                        z: faker.number.float()
                    }), 5),
                    occupancyLevel: faker.number.int({ min: 0, max: 100 }),
                    brand: faker.vehicle.manufacturer(),
                    model: faker.vehicle.model(),
                    outsideTemperature: faker.number.float({ min: 0, max: 40 }),
                    insideTemperature: faker.number.float({ min: 0, max: 40 })
                })
            }
            events.sort((a, b) => a.eventTimestamp.getTime() - b.eventTimestamp.getTime())
            return events
        }

        /** 
         * Uses cursor pagination on event timestamp and returns batch of events and the next cursor.
         * If argument is unspecified, it will grab the first batch of events.
         * If `next` in response is null, all events have been consumed
         * */ 
        paginate(after?: Date): PaginateResponse {
            if (after === undefined) {
                const events = this.events.slice(0, this.batchSize)
                return { events, next: events[events.length-1].eventTimestamp }
            }

            // Find the index of first element that satisfies the cursor
            const startIndex = this.events.findIndex(x => x.eventTimestamp.getTime() > after.getTime())

            // If index is still -1 then all events have been consumed
            if (startIndex === -1) {
                return { events: [], next: undefined }
            }
            let endIndex = startIndex + this.batchSize

            // Ensure we don't go out of bounds
            if (endIndex > this.events.length) {
                endIndex = this.events.length
            }
            const candidates = this.events.slice(startIndex, endIndex)

            // End cursor should be the last element in candidates as it's sorted
            const next = candidates.at(-1)?.eventTimestamp
            return { events: candidates, next }
        }

        /**
         * Returns all events, should only be used for debugging / verifying assessment
         */
        list(): Event[] {
            return this.events
        }
    }
}

namespace harvest {
    export enum VehicleType {
        UNKNOWN,
        CAR,
        BUS,
        HCV
    }

    export type Position = {
        lat: number
        lng: number
        speed: number
    }

    export type Acceleration = {
        x: number
        y: number
        z: number
    }

    export type Gyro = {
        roll: number
        pitch: number
        yaw: number
    }

    export type PositionEvent = {
        id: number
        vehicleId: string
        vehicleType: VehicleType,
        timestamp: Date
        position: Position
        acceleration?: Acceleration
        gyro?: Gyro
        metadata: Record<string, string>
    }

    export class Service {
        private delay: number
        private events: PositionEvent[]

        constructor(delay: number) {
            this.delay = delay
            this.events = []
        }

        /**
         * Appends position event into Compass DB. Does not deduplicate point and each call incurs a delay
         */
        async insert(event: PositionEvent) {
            await sleep(this.delay)
            this.events.push(event)
        }

        /**
         * Returns all position events, should only be used for debugging / verifying assessment
         */
        list(): PositionEvent[] {
            return this.events
        }
    }
}

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
}

export { busdb, harvest }
