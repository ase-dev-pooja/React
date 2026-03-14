import { combineReducers } from "redux";
import shoppingReducer from "./Shopping/shopping-reducer";

export default combineReducers({
  shop: shoppingReducer
});


