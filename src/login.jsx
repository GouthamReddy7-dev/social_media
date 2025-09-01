import { Link, Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './logins.css'
import axios from "axios";
import { useState ,useRef } from "react";
function Login(){
    const htag=useRef()
    const navigate=useNavigate()
    const [name,setname]=useState("")
    const [password,setpassword]=useState("") 
    const logins=()=>{
        axios.post("http://localhost:3001/logins",{name,password})
        .then(result=>{console.log(result)
            if(result.data.status=="successful"){
                console.log(result.data.name)
                //console.log(result.data.photo)
               navigate('/home', { state: { name: result.data.name, photo: result.data.photo } })
            }
            else if(result.data.status=="incorrect_password"){
                htag.current.style="block"
            }
            else if(result.data.status=="No_record"){
                htag.current.textContent="Record dosen't exists"
                htag.current.style="block"
                
                
            }

        })
        .catch(err=>console.log(err))
        console.log(name)
    }
    return(<>
     <div id="inp-box">
                <h2 id="text">LOGIN</h2>
                <lable for="intag" id="labels"><strong>USERNAME</strong></lable>
            <input type="text" placeholder="User name" required className="intag" onChange={(e)=>setname(e.target.value)}/>
                <br></br>
                <lable for="intag" id="labels"><strong>PASSWORD</strong></lable>
                <input type="password" placeholder="Password" required className="intag" onChange={(e)=>setpassword(e.target.value)}/>
                <br></br>
                <button value="submit" className="butt1" onClick={logins}><strong>Login</strong></button>
                <br></br>
                <lable for='btn1' id="labels">Don't have account ?</lable>
                <Link to='/register' value="submit" className="butt1"><strong>Sign up</strong></Link>
            </div>
            <h1 id="ermessage" ref={htag} style={{display:"none"}}>Incorrect Password</h1>
    </>)
}
export default Login










/*<Link {go? to='/home':to'/'}><button value="submit" className="butt1" onClick={logins}><strong>Login</strong></button></Link> 










import { useLocation } from 'react-router-dom';

const Home = () => {
    const location = useLocation();
    const { name, photo } = location.state || {};

    // Default profile image URL
    const defaultPhoto = "https://via.placeholder.com/150";

    return (
        <div>
            <h1>Welcome, {name}!</h1>
            <img
                src={photo || defaultPhoto}
                alt="Profile"
                style={{ width: '150px', height: '150px', borderRadius: '50%' }}
            />
        </div>
    );
};
 this is in the home page !!!









 <img
  src={(location.state?.photo) || "https://via.placeholder.com/150"}
  alt="Profile"
/>

*/