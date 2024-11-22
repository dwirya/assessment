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

export default harvest
