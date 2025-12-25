import { createStore, combineReducers } from 'redux';

const initialStateCustomer = {
  fullName: '',
  nationalId: '',
  createdAt: '',
};

const initialStateAccount = {
  balance: 0,
  loanAmount: 0,
  loanPurpose: '',
};

const accountReducer = (state = initialStateAccount, action) => {
  switch (action.type) {
    case 'account/deposit':
      return {
        ...state,
        balance: state.balance + action.payload,
      };

    case 'account/withdraw':
      return {
        ...state,
        balance: state.balance - action.payload,
      };

    case 'account/requestLoan': {
      if (state.loan > 0) {
        return state;
      }

      return {
        ...state,
        loan: action.payload.loanAmount,
        loanPurpose: action.payload.loanPurpose,
        balance: state.balance + action.payload.loanAmount,
      };
    }

    case 'account/payLoan': {
      return {
        ...state,
        loan: 0,
        loanPurpose: '',
        balance: state.balance - state.loan,
      };
    }

    default:
      return state;
  }
};

const customerReducer = (state = initialStateCustomer, action) => {
  switch (action.type) {
    case 'customer/createCustomer':
      return {
        ...state,
        ...action.payload,
      };

    case 'customer/updateName':
      return {
        ...state,
        fullName: action.payload.fullName,
      };

    default:
      return state;
  }
};

const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});
const store = createStore(rootReducer);

// store.dispatch({ type: 'account/deposit', payload: 500 });
// console.log(store.getState());

// store.dispatch({ type: 'account/withdraw', payload: 300 });
// console.log(store.getState());

// store.dispatch({
//   type: 'account/requestLoan',
//   payload: { loanAmount: 5000, loanPurpose: 'Buy a Car' },
// });
// console.log(store.getState());

// store.dispatch({ type: 'account/payLoan' });
// console.log(store.getState());

// Action Creators -> Amount
function deposit(amount) {
  return { type: 'account/deposit', payload: amount };
}

function withdraw(amount) {
  return { type: 'account/withdraw', payload: amount };
}

function requestLoan(amount, purpose) {
  return {
    type: 'account/requestLoan',
    payload: { loanAmount: amount, loanPurpose: purpose },
  };
}

function payLoan() {
  return { type: 'account/payLoan' };
}

store.dispatch(deposit(500));
console.log(store.getState());

store.dispatch(withdraw(100));
console.log(store.getState());

store.dispatch(requestLoan(1000, 'buy a cheap car'));
console.log(store.getState());

store.dispatch(payLoan());
console.log(store.getState());

// Action Creators -> Customer
function createCustomer(fullName, nationalId) {
  return {
    type: 'customer/createCustomer',
    payload: {
      fullName,
      nationalId,
      createdAt: new Date().toISOString(),
    },
  };
}

function updateName(fullName) {
  return {
    type: 'customer/updateName',
    payload: {
      fullName,
    },
  };
}

store.dispatch(createCustomer('Md Abu Zafar', 'ababah'));
console.log(store.getState());

store.dispatch(updateName('Zafar Mustafa'));
console.log(store.getState());
