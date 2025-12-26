export const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: '',
  isLoading: false,
};

const accountReducer = (state = initialStateAccount, action) => {
  switch (action.type) {
    case 'account/deposit':
      return {
        ...state,
        balance: state.balance + action.payload,
        isLoading: false,
      };

    case 'account/convertingCurrency': {
      return {
        ...state,
        isLoading: true,
      };
    }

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
export function deposit(amount, currency) {
  if (currency === 'USD') {
    return { type: 'account/deposit', payload: amount };
  }

  return async (dispatch, getState) => {
    dispatch({ type: 'account/convertingCurrency' });
    const response = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${currency}&to=USD`
    );
    const data = await response.json();
    const converted = data.rates.USD;

    dispatch({
      type: 'account/deposit',
      payload: converted,
    });
  };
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
