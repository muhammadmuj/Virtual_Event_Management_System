import { eventService } from '../../services/events';

export const FETCH_EVENTS_REQUEST = 'FETCH_EVENTS_REQUEST';
export const FETCH_EVENTS_SUCCESS = 'FETCH_EVENTS_SUCCESS';
export const FETCH_EVENTS_FAILURE = 'FETCH_EVENTS_FAILURE';
export const CREATE_EVENT_REQUEST = 'CREATE_EVENT_REQUEST';
export const CREATE_EVENT_SUCCESS = 'CREATE_EVENT_SUCCESS';
export const CREATE_EVENT_FAILURE = 'CREATE_EVENT_FAILURE';
export const UPDATE_EVENT_REQUEST = 'UPDATE_EVENT_REQUEST';
export const UPDATE_EVENT_SUCCESS = 'UPDATE_EVENT_SUCCESS';
export const UPDATE_EVENT_FAILURE = 'UPDATE_EVENT_FAILURE';
export const DELETE_EVENT_REQUEST = 'DELETE_EVENT_REQUEST';
export const DELETE_EVENT_SUCCESS = 'DELETE_EVENT_SUCCESS';
export const DELETE_EVENT_FAILURE = 'DELETE_EVENT_FAILURE';

export const fetchEvents = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_EVENTS_REQUEST });
    const events = await eventService.getEvents();
    dispatch({
      type: FETCH_EVENTS_SUCCESS,
      payload: events,
    });
  } catch (error) {
    dispatch({
      type: FETCH_EVENTS_FAILURE,
      payload: error.message,
    });
  }
};

export const createEvent = (eventData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_EVENT_REQUEST });
    const event = await eventService.createEvent(eventData);
    dispatch({
      type: CREATE_EVENT_SUCCESS,
      payload: event,
    });
  } catch (error) {
    dispatch({
      type: CREATE_EVENT_FAILURE,
      payload: error.message,
    });
  }
};

export const updateEvent = (id, eventData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_EVENT_REQUEST });
    const event = await eventService.updateEvent(id, eventData);
    dispatch({
      type: UPDATE_EVENT_SUCCESS,
      payload: { id, event },
    });
  } catch (error) {
    dispatch({
      type: UPDATE_EVENT_FAILURE,
      payload: error.message,
    });
  }
};

export const deleteEvent = (id) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_EVENT_REQUEST });
    await eventService.deleteEvent(id);
    dispatch({
      type: DELETE_EVENT_SUCCESS,
      payload: id,
    });
  } catch (error) {
    dispatch({
      type: DELETE_EVENT_FAILURE,
      payload: error.message,
    });
  }
}; 