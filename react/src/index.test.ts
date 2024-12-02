import { test, assert } from "vitest"
import { renderHook } from "@testing-library/react-hooks"

import { HarvestService } from "./harvest"
import { useBrakepointData } from "./hooks"

test("main", () => {
    const numPoints = 10000
    const service = new HarvestService(numPoints)

    const { result } = renderHook(() => useBrakepointData(16, service.points))
    assert.isBelow(result.current.points.length, service.points.length)
    assert.isAtLeast(result.current.points.length, 1)
})
