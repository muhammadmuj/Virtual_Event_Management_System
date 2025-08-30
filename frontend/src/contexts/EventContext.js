import React, { createContext, useContext, useReducer, useEffect } from 'react';
import {
  getEvents,
  createEvent as createEventApi,
  updateEvent as updateEventApi,
  deleteEvent as deleteEventApi,
  rsvpEvent as rsvpEventApi,
  unRsvpEvent as unRsvpEventApi,
} from '../services/events';
import { useAuth } from '../hooks/useAuth';

const EventContext = createContext();

const initialState = {
  events: [],
  currentEvent: null,
  loading: false,
  error: null,
};

const eventReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_EVENTS_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_EVENTS_SUCCESS':
      return {
        ...state,
        events: action.payload,
        loading: false,
        error: null,
      };
    case 'FETCH_EVENTS_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'SET_CURRENT_EVENT':
      return {
        ...state,
        currentEvent: action.payload,
      };
    case 'CREATE_EVENT_SUCCESS':
      return {
        ...state,
        events: [...state.events, action.payload],
      };
    case 'UPDATE_EVENT_SUCCESS':
      return {
        ...state,
        events: state.events.map(event =>
          event._id === action.payload._id ? action.payload : event
        ),
      };
    case 'DELETE_EVENT_SUCCESS':
      return {
        ...state,
        events: state.events.filter(event => event._id !== action.payload),
      };
    default:
      return state;
  }
};

export const EventProvider = ({ children }) => {
  const [state, dispatch] = useReducer(eventReducer, initialState);
  const { token } = useAuth();

  const fetchEvents = async () => {
    dispatch({ type: 'FETCH_EVENTS_START' });
    try {
      const { data } = await getEvents();
      dispatch({ type: 'FETCH_EVENTS_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_EVENTS_FAILURE', payload: error.response?.data?.message || error.message });
    }
  };

  const createEvent = async (eventData) => {
    try {
      const { data } = await createEventApi(eventData, token);
      dispatch({ type: 'CREATE_EVENT_SUCCESS', payload: data });
      return data;
    } catch (error) {
      throw error;
    }
  };

  const updateEvent = async (id, eventData) => {
    try {
      const { data } = await updateEventApi(id, eventData, token);
      dispatch({ type: 'UPDATE_EVENT_SUCCESS', payload: data });
      return data;
    } catch (error) {
      throw error;
    }
  };

  const deleteEvent = async (id) => {
    try {
      await deleteEventApi(id, token);
      dispatch({ type: 'DELETE_EVENT_SUCCESS', payload: id });
    } catch (error) {
      throw error;
    }
  };

  const rsvpEvent = async (id) => {
    try {
      const { data } = await rsvpEventApi(id, token);
      fetchEvents();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const unRsvpEvent = async (id) => {
    try {
      const { data } = await unRsvpEventApi(id, token);
      fetchEvents();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const setCurrentEvent = (event) => {
    dispatch({ type: 'SET_CURRENT_EVENT', payload: event });
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, []);

  const value = {
    ...state,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    rsvpEvent,
    unRsvpEvent,
    setCurrentEvent,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
};

export { EventContext };

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
}; 