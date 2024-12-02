import { faker } from "@faker-js/faker"

type PositionEvent = {
    pointId: string // unique point ID
    vehicleId: string // unique vehicle ID
    timestamp: Date  // event timestamp
    ingestedAt: Date // ingestion timestamp 
    position: {
        longitude: number
        latitude: number
    }
    speed?: number
    bearing?: number

    // Acceleration in units of g. Some range of values:
    // - <= 0.09g: minimal acceleration, values could be due to noise
    // - 0.1g <= x <= 0.4g: mild acceleration, minor braking / swerving
    // - 0.5g <= x <= 0.8g: considerable acceleration, harsh braking / swerving
    // - >= 0.9g: large acceleration, may be involved in accidents
    acceleration?: {
        x: number // positive means forward, negative means backward 
        y: number // positive means right, negative means left
        z: number // vertical acceleration perpendicular to Earth plane
    }

    // Gyro in units of degrees per second
    gyro?: {
        roll: number
        pitch: number
        yaw: number
    }
    fuelOrCharge?: number // percentage of fuel / charge level in the vehicle
    odometer?: number // odometer reading in kilometres
    make?: string
    model?: string
}


class HarvestService {
    private events: PositionEvent[]

    constructor(numPoints: number) {
        this.events = this.mockEvents(numPoints)
    }
    
    /**
     * Retrieves all connected vehicle data. For the purpose of this test we will
     * return statically defined points
     * @returns {PositionEvent[]}
     */
    get points(): PositionEvent[] {
        return this.events
    }

    private mockEvents(numPoints: number): PositionEvent[] {
        const events: PositionEvent[] = []
        for (let i = 0; i < numPoints; i++) {
            events.push({
                pointId: faker.string.nanoid(),
                vehicleId: faker.vehicle.vin(),
                timestamp: faker.date.between({
                    from: '2024-12-01',
                    to: '2024-12-02'
                }),
                ingestedAt: new Date(),
                position: {
                    longitude: faker.location.longitude({ min: 114, max: 153, precision: 8 }),
                    latitude: faker.location.latitude({ min: -43, max: -9, precision: 8 }),
                },
                speed: faker.number.float({ min: 0, max: 150, fractionDigits: 2 }),
                acceleration: faker.helpers.maybe(() => ({
                    x: faker.number.float({ min: 0.01, max: 1.0 }),
                    y: faker.number.float({ min: 0.01, max: 1.0 }),
                    z: faker.number.float({ min: 0.01, max: 1.0 })
                })),
                gyro: faker.helpers.maybe(() => ({
                    roll: faker.number.float({ min: 0, max: 359 }),
                    pitch: faker.number.float({ min: 0, max: 359 }),
                    yaw: faker.number.float({ min: 0, max: 359 })
                })),
                fuelOrCharge: faker.helpers.maybe(() => faker.number.int({ min: 5, max: 99 })),
                odometer: faker.helpers.maybe(() => faker.number.int({ min: 0, max: 1000000 })),
                make: faker.helpers.maybe(() => faker.vehicle.manufacturer()),
                model: faker.helpers.maybe(() => faker.vehicle.model())
            })
        }
        return events
    }
}

export type { PositionEvent }
export { HarvestService }
