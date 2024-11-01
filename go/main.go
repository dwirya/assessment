package main

import (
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
