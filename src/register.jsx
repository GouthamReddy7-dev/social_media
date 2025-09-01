import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
import './logins.css'
function Register(){
    let emails = useRef();
    let uname = useRef();
    let pass = useRef();
    const [name, setname] = useState('')
    const [passw, setpassw] = useState('')
    const [email, setemail] = useState('')
   
    function handelsubmit(){
        axios.post("http://localhost:3001/Register",{username:name,password:passw,email})
        .then(res=>console.log(res))
        .catch(err=>console.log(err))
    }
    return(
        <>
        <div id="inp-box" style={{ paddingBottom: "40px" }}>
                    <h2 id="text" style={{ top: "1px" }}>Sign Up</h2>
                    <lable for="intag" id="labels"><strong>USERNAME</strong></lable>
                    <input type="text" placeholder="User name" required className="intag"  ref={uname} onChange={(e) => setname(e.target.value)} />
                    <br></br>
                    <lable for="intag" id="labels"><strong>PASSWORD</strong></lable>
                    <input type="password" placeholder="Password" required className="intag" ref={pass} onChange={(e) => setpassw(e.target.value)} />
                    <br></br>
                    <lable for="intag" id="labels"><strong>EMAIL</strong></lable>
                    <input type="email" placeholder="enter email" required className="intag"  ref={emails} onChange={(e) => setemail(e.target.value)} />
                    <br></br>
                    <button value="submit" className="butt1" onClick={handelsubmit}><strong>Sign Up</strong></button>
                    <br></br>
                    <lable for='btn1' style={{position:"relative",left:"60px"}}>Already have account ?</lable>
                    <Link to='/login' value="submit" className="butt1"><strong>Sign In</strong></Link>
                </div>
        </>
    )
}
export default Register