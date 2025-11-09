let initialState={
    counter:0
}
export default  function counterReducer(state=initialState,action) {
    switch(action.type){
        case "INCREACE":
            return {...state,counter:state.counter+1}
         case "DECREACE" :
            return {...state,counter:state.counter-1}  
            default:
                return state
    }
}
