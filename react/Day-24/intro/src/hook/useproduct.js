import {  useEffect, useState } from "react"

const useproduct = (url) => {
    const [data, setData] = useState([])
    
  
    const fetchData = async () => {
        try {
            const res = await (await fetch(url)).json()
            const key = Object.keys(res).find((e) => Array.isArray(res[e]))
            setData(res[key])

        } catch (error) {
            console.log(error);

        }
    }       



    useEffect(() => {
        fetchData()
    }, [])


    return { data }
}

export default useproduct;