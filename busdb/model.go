package busdb

import "time"

type Acceleration struct {
	X float32 `faker:"boundary_start=-1.0, boundary_end=1.0"`
	Y float32 `faker:"boundary_start=-1.0, boundary_end=1.0"`
	Z float32 `faker:"boundary_start=-1.0, boundary_end=1.0"`
}

type Event struct {
	ID                 int            `faker:"-"`
	VehicleID          string         `faker:"uuid_digit"`
	RouteNumber        int            `faker:"boundary_start=1, boundary_end=500"` // e.g. 500 goes to Top Ryde
	EventTimestamp     time.Time      `faker:"compass_timestamp"`                  // timestamp when event occurs
	IngestTimestamp    time.Time      `faker:"compass_timestamp"`                  // timestamp when event arrives in Bus DB
	Lat                float64        `faker:"lat"`                                // in degrees
	Lng                float64        `faker:"long"`                               // in degrees
	Speed              float32        `faker:"boundary_start=0, boundary_end=120"` // in kph
	Accelerations      []Acceleration `faker:"slice_len=5"`                        // list of acceleration observations between event delays
	OccupancyLevel     int            `faker:"boundary_start=0, boundary_end=100"` // no. of people on the bus
	Brand              string         `faker:"word"`                               // company which manufactures this vehicle
	Model              string         `faker:"word"`                               // specific model of the vehicle
	OutsideTemperature int            `faker:"boundary_start=10, boundary_end=35"` // in Celcius
	InsideTemperature  int            `faker:"boundary_start=10, boundary_end=30"` // in Celcius
}

type Service interface {
	// Uses cursor pagination on event timestamp and returns batch of events and the next cursor.
	// If argument is nil, it will grab the first batch of events.
	// If the second element in result tuple is nil, all events have been consumed
	Paginate(after *time.Time) ([]Event, *time.Time)

	// Returns all events, should only be used for debugging / verifying assessment
	List() []Event
}
