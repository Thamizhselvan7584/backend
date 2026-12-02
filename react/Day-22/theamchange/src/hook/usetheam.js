import { useEffect, useState } from "react"

const theam =()=>{
    const [data,setData] = useState(true);


    const handleChange =()=>{
        setData(!data)
    }

    return {data ,handleChange}
}

export default theam;