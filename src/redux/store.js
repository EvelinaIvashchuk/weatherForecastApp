import { createStore } from "redux";

const initialState = {
  city: "Київ",
  temp: 22,
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "SET_CITY":
      return { ...state, city: action.payload };

    case "SET_TEMP":
      return { ...state, temp: action.payload };

    default:
      return state;
  }
}

const store = createStore(reducer);

export default store;