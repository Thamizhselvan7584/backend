import { useEffect, useRef, useState } from "react";

const StudentForm = () => {
    const nameRef = useRef("")
    const emailRef = useRef("")
    const ageRef = useRef("")
    const [data, setData] = useState([])

    useEffect(() => {
        nameRef.current.focus()
    }, [])


    const handleAdd = () => {
        let obj = { id: Date.now(), name: nameRef.current.value, email: emailRef.current.value, age: ageRef.current.value }


        setData([...data, obj])
        nameRef.current.value = ""
        emailRef.current.value = ""
        ageRef.current.value = ""
        nameRef.current.focus();
    }


    return (
        <>
            <div className="flex gap-20 p-2 ">
                <input type="text" ref={nameRef} placeholder="Enter the name" className="border rounded" />
                <input type="email" ref={emailRef} placeholder="Enter the name" className="border rounded" />
                <input type="number" ref={ageRef} placeholder="Enter the name" className="border rounded" />
            </div>
            <div>
                <button onClick={handleAdd} className="bg-black text-white p-2 rounded 2xl mx-3">Sumbit</button>
            </div>
            <div>
                {data.map((e) => (
                    <div key={e.id}>
                        <h1>{e.name}</h1>
                        <h1>{e.email}</h1>
                        <h1>{e.age}</h1>

                    </div>
                ))}
            </div>
        </>
    );
};

export default StudentForm;