import counterReducer from "./counterReducer";
import {createStore} from "redux"
let store=createStore(counterReducer)
export default store
// import {combineReducers, createStore} from "redux"
// import userReducer from "./userReducer"
// import productReducer from "./productReducer"

// const rootReducer=combineReducers({
//     users:userReducer,
//     product:productReducer
// })
// const store=createStore(rootReducer)
// export default store