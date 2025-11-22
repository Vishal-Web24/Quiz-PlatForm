import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { questionReducer } from './questionReducer';
import { playerReducer } from './playerReducer';

const rootReducer = combineReducers({
  questions: questionReducer,
  player: playerReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));

