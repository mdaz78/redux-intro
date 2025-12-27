import { createSlice } from '@reduxjs/toolkit';

export const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: '',
  isLoading: false,
};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance += action.payload;
      state.isLoading = false;
    },
    withdraw(state, action) {
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(amount, loanPurpose) {
        return {
          payload: { amount, purpose: loanPurpose },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) {
          return;
        }
        state.balance += action.payload.amount;
        state.loan += action.payload.amount;
        state.loanPurpose = action.payload.purpose;
      },
    },
    payLoan(state) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = '';
    },
    convertingCurrency(state) {
      state.isLoading = true;
    },
  },
});

export const { withdraw, requestLoan, payLoan } = accountSlice.actions;

export function deposit(amount, currency) {
  if (currency === 'USD') {
    return { type: 'account/deposit', payload: amount };
  }

  return async (dispatch) => {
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

export default accountSlice.reducer;
