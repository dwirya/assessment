package harvest

import (
	"sync"
	"time"
)

type service struct {
	delay  time.Duration
	mu     sync.Mutex
	events []*PositionEvent
}

func NewService(delay time.Duration) Service {
	return &service{
		delay:  delay,
		mu:     sync.Mutex{},
		events: []*PositionEvent{},
	}
}

func (s *service) Insert(pe *PositionEvent) {
	// Simulate API delay
	time.Sleep(s.delay)
	s.mu.Lock()
	s.events = append(s.events, pe)
	s.mu.Unlock()
}

func (s *service) List() []PositionEvent {
	events := make([]PositionEvent, 0)
	for _, event := range s.events {
		events = append(events, *event)
	}
	return events
}
