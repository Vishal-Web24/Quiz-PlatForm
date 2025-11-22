const SET_NAME = 'player/setName';
const SET_RESULT = 'player/setResult';
const RESET_RESULT = 'player/resetResult';

const initialState = {
  fullName: '',
  lastResult: null,
};

export const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_NAME:
      return {
        ...state,
        fullName: action.payload,
      };
    case SET_RESULT:
      return {
        ...state,
        lastResult: action.payload,
      };
    case RESET_RESULT:
      return {
        ...state,
        lastResult: null,
      };
    default:
      return state;
  }
};

export const setPlayerName = (name) => ({
  type: SET_NAME,
  payload: name,
});

export const setQuizResult = (result) => ({
  type: SET_RESULT,
  payload: result,
});

export const resetQuizResult = () => ({
  type: RESET_RESULT,
});

