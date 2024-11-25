import busdb from "./busdb"
import harvest from "./harvest"

export class IngestService {
    async ingest(api: busdb.Service, harvester: harvest.Service): Promise<void> {
        const { events, next } = api.paginate()
        console.log(events)
    }
}
