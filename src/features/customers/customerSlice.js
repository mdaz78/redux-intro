export const initialStateCustomer = {
  fullName: '',
  nationalId: '',
  createdAt: '',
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

// Action Creators -> Customer
export function createCustomer(fullName, nationalId) {
  return {
    type: 'customer/createCustomer',
    payload: {
      fullName,
      nationalId,
      createdAt: new Date().toISOString(),
    },
  };
}

export function updateName(fullName) {
  return {
    type: 'customer/updateName',
    payload: {
      fullName,
    },
  };
}

export default customerReducer;
