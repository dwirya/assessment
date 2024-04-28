package busdb

import "time"

type Service interface {
	// Uses cursor pagination on event timestamp and sends batches of at most 10 events
	Get(after time.Time) Result

	// Returns all events, should only be used for debugging / verifying assessment
	List() []Event
}

type service struct {
	events []Event
}

func NewService() Service {
	return &service{bootstrapEvents()}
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

func bootstrapEvents() []Event {
	return nil
}
