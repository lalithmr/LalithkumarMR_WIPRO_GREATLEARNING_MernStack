import { EventEmitter } from 'events';
import { ActionTypes } from './ActionTypes';
import AppDispatcher from './Dispatcher';

const CHANGE_EVENT = 'change';

// Create a class to demonstrate Dependency Injection
class BookStoreClass extends EventEmitter {
  constructor(dispatcher) {
    super();
    this.books = [
      { id: '1', title: '1984', author: 'George Orwell', price: 15.99 },
      { id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 12.99 }
    ];

    // Inject the dispatcher dependency
    this.dispatcher = dispatcher;
    this.dispatchToken = this.dispatcher.register(this.handleAction.bind(this));
  }

  getBooks() {
    return this.books;
  }

  emitChange() {
    this.emit(CHANGE_EVENT);
  }

  addChangeListener(callback) {
    this.on(CHANGE_EVENT, callback);
  }

  removeChangeListener(callback) {
    this.removeListener(CHANGE_EVENT, callback);
  }

  handleAction(action) {
    switch (action.type) {
      case ActionTypes.ADD_BOOK:
        this.books.push(action.payload);
        this.emitChange();
        break;
      default:
        // Do nothing
    }
  }
}

// Instantiate the Store with Dependency Injection (passing AppDispatcher)
const BookStore = new BookStoreClass(AppDispatcher);

export default BookStore;
