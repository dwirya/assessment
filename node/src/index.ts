import type { busdb, harvest } from "./api"

export class IngestService {
    ingest(api: busdb.Service, harvester: harvest.Service): void {
        const { events, next } = api.paginate()
        console.log(events, next)
    }
}
