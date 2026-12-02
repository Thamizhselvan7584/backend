import { useEffect, useState } from "react"


const useFetchdata = (url) => {

    const [saveData, setSaveData] = useState([])

    const fetchData = async () => {

        try {
            const res = await fetch(url)
            const changeData = await res.json()



            setSaveData(changeData)
            // console.log(changeData);
            
        } catch (error) {

            console.log(error);


        }

    }

    useEffect(() => {  
        fetchData()
    }, [])

   console.log( "data",saveData);
   


    return { saveData }




}

export default useFetchdata