import { combineReducers } from "redux"
import counterReducer from "./reducer"

const appReducer = combineReducers({
    count: counterReducer
})

export default appReducer