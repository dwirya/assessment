package main

import (
	"testing"

	"github.com/compass-iot/assessment/busdb"
	"github.com/compass-iot/assessment/harvest"
	"github.com/stretchr/testify/require"
)

func TestServiceIngestion(t *testing.T) {
	busApi := busdb.NewService(10)
	harvester := harvest.NewService()
	ingester := NewService()

	ingester.Ingest(busApi, harvester)
	requireLossless(t, busApi.List(), harvester.List())
}

func requireLossless(t *testing.T, al []busdb.Event, bl []harvest.PositionEvent) {
	am := make(map[int]busdb.Event)
	bm := make(map[int]harvest.PositionEvent)
	for _, ai := range al {
		am[ai.ID] = ai
	}
	for _, bi := range bl {
		bm[bi.ID] = bi
	}
	require.EqualValuesf(t, len(am), len(bm), "different event count in bus & harvest")
	require.EqualValuesf(t, len(al), len(am), "duplicates in bus event")
	require.EqualValuesf(t, len(bl), len(bm), "duplicates in harvest event")
	for k, a := range am {
		b, ok := bm[k]
		require.True(t, ok)
		requireCorrectMapping(t, a, b)
	}
	for k, b := range bm {
		a, ok := am[k]
		require.True(t, ok)
		requireCorrectMapping(t, a, b)
	}
}

func requireCorrectMapping(t *testing.T, a busdb.Event, b harvest.PositionEvent) {
	require.EqualValues(t, a.ID, b.ID)
	require.EqualValues(t, a.VehicleID, b.VehicleID)
	require.EqualValues(t, a.EventTimestamp, b.Timestamp)
	require.EqualValues(t, a.Lat, b.Position.Lat)
	require.EqualValues(t, a.Lng, b.Position.Lng)
	require.EqualValues(t, a.Speed, b.Position.Speed)
	require.NotNil(t, b.Acceleration, "acc exists in bus API")     // we expose acceleration in bus API so acc shouldn't be nil
	require.Nilf(t, b.Gyro, "gyro is not available in bus API")    // we purposely don't reveal gyro in bus API
	require.NotEmptyf(t, b.Metadata, "missing important metadata") // there are useful variances in bus API so metadata shouldn't be empty
}
