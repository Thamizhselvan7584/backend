import { useState } from "react";
import Regester from "./Regester";

const Login = () => {
    const [datas, setDatas] = useState({ username: "", useremail: "", userpassword: "" })
    const handleChange = (e) => {
        setDatas((p) =>({...p,[e.target.name]:e.target.value}))
    }
    const handleSumbit =(e)=>{
        e.preventdefault()

        if(!datas.username || !datas.useremail || !datas.userpassword ){
            alert("File the data")
            return
        }
    }

    let obj = {id:Date.now(),username:datas.username,useremail:datas.useremail,userpassword:datas.userpassword}

    return (
        <>
            <form onSubmit={handleSumbit}>
                <input type="text" value={datas.username} name="username" placeholder="Enter your Name" onChange={handleChange} />
                <input type="email" value={datas.useremail} name="useremail" placeholder="Enter your email" onChange={handleChange} />
                <input type="password" value={datas.userpassword    } name="userpassword" placeholder="password" onChange={handleChange} />
                <input type="submit " value={"Regester"} />
            </form>
        </>
    );
};

export default Login;