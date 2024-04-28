package busdb

import "time"

type Acceleration struct {
	X float32
	Y float32
	Z float32
}

type Event struct {
	ID                 int
	VehicleID          int
	RouteNumber        string         // e.g. 500x goes to Top Ryde
	EventTimestamp     time.Time      // timestamp when event occurs
	IngestTimestamp    time.Time      // timestamp when event arrives in Bus DB
	Lat                float64        // in degrees
	Lng                float64        // in degrees
	Accelerations      []Acceleration // list of acceleration observations between event delays
	OccupancyLevel     int            // no. of people on the bus
	Brand              string         // company which manufactures this vehicle
	Model              string         // specific model of the vehicle
	OutsideTemperature int            // in Celcius
	InsideTemperature  int            // in Celcius
}

type Result struct {
	// Cursor to get next batch of results. If it's nil then all data has been consumed
	Next *time.Time
	Data []Event
}
