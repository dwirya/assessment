package main

import (
	"testing"

	"github.com/compass-iot/assessment/busdb"
	"github.com/compass-iot/assessment/harvest"
	"github.com/davecgh/go-spew/spew"
	"github.com/stretchr/testify/require"
)

func TestServiceIngestion(t *testing.T) {
	busApi := busdb.NewService(10)
	harvester := harvest.NewService()
	ingester := NewService()

	ingester.Ingest(busApi, harvester)

	spew.Dump(busApi.List())

	require.EqualValuesf(t, len(busApi.List()), len(harvester.List()), "lost / duplicate packets")
}
