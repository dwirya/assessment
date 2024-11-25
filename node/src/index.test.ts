import { assert, test } from "vitest"

import busdb from "./busdb"
import harvest from "./harvest"
import { IngestService } from "./index"

const BUS_BATCH_SIZE = 10
const BUS_TOTAL_SIZE = 100
const HARVEST_DELAY_MS = 30

test("main", async () => {
    const start = new Date()
    const busApi = new busdb.Service(BUS_BATCH_SIZE, BUS_TOTAL_SIZE)
    const harvester = new harvest.Service(HARVEST_DELAY_MS)
    const ingester = new IngestService()
    
    await ingester.ingest(busApi, harvester)
    assertLossless(busApi.list(), harvester.list())
    assertConcurrency(start)
})

function assertLossless(al: busdb.Event[], bl: harvest.PositionEvent[]) {
    const am = new Map<number, busdb.Event>(al.map(a => [a.id, a]))
    const bm = new Map<number, harvest.PositionEvent>(bl.map(b => [b.id, b]))
    
    assert.equal(am.size, bm.size, "different event count in bus & harvest")
    assert.equal(al.length, am.size, "duplicates in bus event")
    assert.equal(bl.length, bm.size, "duplicates in harvest event")
    
    am.forEach((av, ak) => {
        const bv = bm.get(ak)
        assert.ok(bv)
        assertCorrectMapping(av, bv!!)
    })
    bm.forEach((bv, bk) => {
        const av = am.get(bk)
        assert.ok(av)
        assertCorrectMapping(av!!, bv)
    })
}

function assertCorrectMapping(a: busdb.Event, b: harvest.PositionEvent) {
    assert.strictEqual(a.id, b.id)
    assert.strictEqual(a.vehicleId, b.vehicleId)
    assert.deepStrictEqual(a.eventTimestamp, b.timestamp)
    assert.strictEqual(a.lat, b.position.lat)
    assert.strictEqual(a.lng, b.position.lng)
    assert.strictEqual(a.speed, b.position.speed)
    assert.ok(b.acceleration, "acc exists in bus API")
    assert.isUndefined(b.gyro, "gyro is not available in bus API")
    assert.isNotEmpty(b.metadata, "missing important metadata")
}

function assertConcurrency(start: Date) {
    const now = new Date()
    const durationIfSequential = HARVEST_DELAY_MS * BUS_TOTAL_SIZE
    assert.isBelow(now.getMilliseconds() - start.getMilliseconds(), durationIfSequential, "too slow, are you calling Harvest sequentially ?")
}
