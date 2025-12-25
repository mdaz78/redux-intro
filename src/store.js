import { createStore, combineReducers } from 'redux';

import accountReducer from './features/accounts/accountSlice';
import customerReducer from './features/customers/customerSlice';

const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(rootReducer);

export default store;

// store.dispatch(deposit(500));
// console.log(store.getState());

// store.dispatch(withdraw(100));
// console.log(store.getState());

// store.dispatch(requestLoan(1000, 'buy a cheap car'));
// console.log(store.getState());

// store.dispatch(payLoan());
// console.log(store.getState());

// store.dispatch(createCustomer('Md Abu Zafar', 'ababah'));
// console.log(store.getState());

// store.dispatch(updateName('Zafar Mustafa'));
// console.log(store.getState());
