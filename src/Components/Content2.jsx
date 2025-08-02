import { useEffect } from "react"
import { useState } from "react"

function Content2(){
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    console.log("Interval has been setup")
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => {

      console.log("Cancelled Interval")
      clearInterval(timer);
    }
  }, [])
  return(
    <>
    <h2>This is the Current Time: {time.toLocaleDateString()} - {time.toLocaleTimeString()}</h2>
    </>
  )
}
export default Content2