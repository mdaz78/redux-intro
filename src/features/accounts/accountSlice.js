export const initialStateAccount = {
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

// Action Creators -> Amount
export function deposit(amount) {
  return { type: 'account/deposit', payload: amount };
}

export function withdraw(amount) {
  return { type: 'account/withdraw', payload: amount };
}

export function requestLoan(amount, purpose) {
  return {
    type: 'account/requestLoan',
    payload: { loanAmount: amount, loanPurpose: purpose },
  };
}

export function payLoan() {
  return { type: 'account/payLoan' };
}

export default accountReducer;
