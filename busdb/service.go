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

type Service interface {
	// Uses cursor pagination on event timestamp and sends batches of at most 10 events
	Get(after time.Time) Result

	// Returns all events, should only be used for debugging / verifying assessment
	List() []Event
}

type service struct {
	events []Event
}

func NewService(size int) Service {
	return &service{populateEvents(size)}
}

func (s *service) Get(after time.Time) Result {
	candidates := []Event{}
	for _, evt := range s.events {
		if evt.EventTimestamp.After(after) {
			candidates = append(candidates, evt)
		}
	}
	var next *time.Time
	if len(candidates) > 10 {
		candidates = candidates[:len(candidates)-1]
		next = &candidates[len(candidates)-1].EventTimestamp
	}
	return Result{
		Next: next,
		Data: candidates,
	}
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
		evts = append(evts, evt)
	}
	// Since we're using index access in Get(), we need to maintain a sorted slice
	slices.SortStableFunc(evts, func(a, b Event) int {
		return a.EventTimestamp.Compare(b.EventTimestamp)
	})
	return evts
}
