import { loadQuestionsFromStorage, persistQuestionsToStorage } from '../utils/storage';

const HYDRATE = 'questions/hydrate';
const ADD_BULK = 'questions/addBulk';
const UPDATE = 'questions/update';
const DELETE = 'questions/delete';
const TOGGLE_STATUS = 'questions/toggleStatus';

const initialState = {
  items: loadQuestionsFromStorage(),
};

export const questionReducer = (state = initialState, action) => {
  switch (action.type) {
    case HYDRATE:
      return {
        ...state,
        items: action.payload,
      };
    case ADD_BULK:
      return {
        ...state,
        items: [...state.items, ...action.payload],
      };
    case UPDATE:
      return {
        ...state,
        items: state.items.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload.data } : item)),
      };
    case DELETE:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case TOGGLE_STATUS:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, status: action.payload.status } : item
        ),
      };
    default:
      return state;
  }
};

const hydrate = (items) => ({
  type: HYDRATE,
  payload: items,
});

const addBulk = (items) => ({
  type: ADD_BULK,
  payload: items,
});

const updateOne = (id, data) => ({
  type: UPDATE,
  payload: { id, data },
});

const deleteOne = (id) => ({
  type: DELETE,
  payload: id,
});

const toggleStatus = (id, status) => ({
  type: TOGGLE_STATUS,
  payload: { id, status },
});

export const hydrateQuestions = () => (dispatch) => {
  const stored = loadQuestionsFromStorage();
  dispatch(hydrate(stored));
};

export const addQuestions = (items) => (dispatch, getState) => {
  dispatch(addBulk(items));
  persistQuestionsToStorage(getState().questions.items);
};

export const updateQuestion = (id, data) => (dispatch, getState) => {
  dispatch(updateOne(id, data));
  persistQuestionsToStorage(getState().questions.items);
};

export const deleteQuestion = (id) => (dispatch, getState) => {
  dispatch(deleteOne(id));
  persistQuestionsToStorage(getState().questions.items);
};

export const setQuestionStatus = (id, status) => (dispatch, getState) => {
  dispatch(toggleStatus(id, status));
  persistQuestionsToStorage(getState().questions.items);
};

