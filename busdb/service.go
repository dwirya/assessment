package busdb

import (
	"fmt"
	"reflect"
	"slices"
	"time"

	"github.com/go-faker/faker/v4"
)

func must[T any](val T, err error) T {
	if err != nil {
		panic(err)
	}
	return val
}

func init() {
	_ = faker.AddProvider("compass_timestamp", func(v reflect.Value) (any, error) {
		return time.Parse(time.DateTime,
			fmt.Sprintf("2023-%02d-%02d %02d:%02d:%02d",
				must(faker.RandomInt(1, 12, 1))[0], // month
				must(faker.RandomInt(1, 28, 1))[0], // day
				must(faker.RandomInt(0, 23, 1))[0], // hour
				must(faker.RandomInt(0, 59, 1))[0], // minute
				must(faker.RandomInt(0, 59, 1))[0], // second
			),
		)
	})
}

type service struct {
	batchSize int
	events    []Event
}

func NewService(batchSize, totalSize int) Service {
	return &service{batchSize, populateEvents(totalSize)}
}

func (s *service) Paginate(after *time.Time) ([]Event, *time.Time) {
	if after == nil {
		candidates := s.events[:s.batchSize]
		return candidates, &candidates[len(candidates)-1].EventTimestamp
	}

	// Find the index of first element that satisfies the cursor
	startIndex := -1
	for i, event := range s.events {
		if event.EventTimestamp.After(*after) {
			startIndex = i
			break
		}
	}

	// If index is still -1 then all events have been consumed
	if startIndex == -1 {
		return []Event{}, nil
	}
	endIndex := startIndex + s.batchSize

	// Ensure we don't go out of bounds
	if endIndex > len(s.events) {
		endIndex = len(s.events)
	}
	candidates := s.events[startIndex:endIndex]

	// End cursor should be the last element in candidates as it's sorted
	endCursor := new(time.Time)
	if len(candidates) > 0 {
		endCursor = &candidates[len(candidates)-1].EventTimestamp
	}
	return candidates, endCursor
}

func (s *service) List() []Event {
	return s.events
}

func populateEvents(size int) []Event {
	evts := []Event{}
	for i := 0; i < size; i++ {
		evt := Event{}
		if err := faker.FakeData(&evt); err != nil {
			panic(err)
		}
		evt.ID = i
		evts = append(evts, evt)
	}
	// Since we're using index access in Get(), we need to maintain a sorted slice
	slices.SortStableFunc(evts, func(a, b Event) int {
		return a.EventTimestamp.Compare(b.EventTimestamp)
	})
	return evts
}
