import AppDispatcher from './Dispatcher';
import { ActionTypes } from './ActionTypes';
import { v4 as uuidv4 } from 'uuid';

export const BookActions = {
  addBook(book) {
    AppDispatcher.dispatch({
      type: ActionTypes.ADD_BOOK,
      payload: {
        id: uuidv4(),
        ...book,
      },
    });
  },
};
