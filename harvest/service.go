package harvest

import (
	"sync"
	"time"
)

type Service interface {
	Insert(*PositionEvent)
	List() []PositionEvent
}

type service struct {
	mu     sync.Mutex
	events []*PositionEvent
}

func NewService() Service {
	return &service{
		mu:     sync.Mutex{},
		events: []*PositionEvent{},
	}
}

func (s *service) Insert(pe *PositionEvent) {
	s.mu.Lock()
	defer s.mu.Unlock()
	time.Sleep(time.Millisecond * 50) // Simulate upload delay
	s.events = append(s.events, pe)
}

func (s *service) List() []PositionEvent {
	events := make([]PositionEvent, len(s.events))
	for _, pe := range s.events {
		events = append(events, *pe)
	}
	return events
}
