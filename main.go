package main

import (
	"slices"

	"github.com/compass-iot/assessment/busdb"
	"github.com/compass-iot/assessment/harvest"
	"github.com/davecgh/go-spew/spew"
)

type Service interface {
	// Ingest should exit only if all events from bus API have been ingested into Harvest
	Ingest(api busdb.Service, harvester harvest.Service)
}

type service struct{}

func NewService() Service {
	return &service{}
}

func (s *service) Ingest(api busdb.Service, harvester harvest.Service) {
	// Get some samples
	events, cursor := api.Paginate(nil)
	spew.Dump(events, cursor)

	// Do something from bus API to Harvest
}

func ptr[T any](val T) *T {
	return &val
}

func avg[T int | float32 | float64](slice []T) T {
	var sum T
	for _, el := range slice {
		sum += el
	}
	return sum / T(len(slice))
}

func median[T int | float32 | float64](slice []T) T {
	slices.SortStableFunc[[]T, T](slice, func(a, b T) int {
		return int(a - b)
	})
	if len(slice)%2 != 0 {
		return slice[len(slice)/2]
	}
	return (slice[len(slice)/2] + slice[(len(slice)/2)+1]) / T(2.0)
}
