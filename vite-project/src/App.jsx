import { useDispatch, useSelector } from "react-redux"
import { decreace, increase } from "./action"

export default function App(){
  let counter=useSelector((state)=>state.counter)
  let dispatch=useDispatch()
  console.log(dispatch)
  return(
    <div>
      <h1>Counter value is :{counter}</h1>
      <button onClick={()=>{dispatch(increase())}}>increase</button>
      <button onClick={()=>{dispatch(decreace())}}>decrease</button>
    </div>
  )
}