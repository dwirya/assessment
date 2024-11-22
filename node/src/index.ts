import type busdb from "./busdb"
import type harvest from "./harvest"

export class IngestService {
    ingest(api: busdb.Service, harvester: harvest.Service): void {
        const { events, next } = api.paginate()
        console.log(events, next)
    }
}
