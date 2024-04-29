package harvest

import "time"

type VehicleType int

const (
	VehicleTypeUnknown VehicleType = iota
	VehicleTypeCar     VehicleType = 1
	VehicleTypeBus     VehicleType = 2
	VehicleTypeHCV     VehicleType = 3
)

type Position struct {
	Lat   float64
	Lng   float64
	Speed float32
}

type Acceleration struct {
	X *float32
	Y *float32
	Z *float32
}

type Gyro struct {
	Roll  float32
	Pitch float32
	Yaw   float32
}

type PositionEvent struct {
	ID           int
	VehicleID    string
	VehicleType  VehicleType
	Timestamp    time.Time
	Position     Position
	Acceleration *Acceleration
	Gyro         *Gyro
	Metadata     map[string]string
}

type Service interface {
	// Appends position event into Compass DB. Does not deduplicate point and each call incurs a delay
	Insert(*PositionEvent)

	// Returns all position events, should only be used for debugging / verifying assessment
	List() []PositionEvent
}
