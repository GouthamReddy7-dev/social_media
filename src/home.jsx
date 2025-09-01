import Nav from "./nav"
import { FaBrain } from "react-icons/fa"
import { FaUserFriends } from "react-icons/fa"
import { FaSave } from "react-icons/fa"
import { FaVideo } from "react-icons/fa"
import { MdFeed } from "react-icons/md"
import { RiMemoriesFill } from "react-icons/ri"
import { MdGroups } from "react-icons/md"
import { FaLandmark } from "react-icons/fa"
import { MdEmojiEvents } from "react-icons/md"
import { BsFileEarmarkImage, BsFileImage } from "react-icons/bs"
import { FaHeart } from "react-icons/fa"
import { FaRegComment } from "react-icons/fa"
//import profile from "./assets/cartoon.jpg"
import defaultimages from './assets/defaultpics.jpg'
import { useState,useRef, useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"
import io from "socket.io-client"
function Home() {
  const location=useLocation()
  const datasss=location.state||[]
    const fileInputRef = useRef(null);
    const testref=useRef()
    const mose=useRef()
    const[file,setfiles]=useState()
    const[nme,settst]=useState("test")
    const[twt,settwt]=useState("")
    const [trig,settrig]=useState(0)
    const [dta,setdta]=useState([])
    const[sendmsg,setsendmsg]=useState("")
    const[recm,setrecm]=useState("")
  const handleDivClick = () => {
    fileInputRef.current.click();
  };
  function postdetails(){
    //settst(testref.current.textContent)
    const formdata=new FormData()
    formdata.append('img',file)
    formdata.append('twt',twt)
    formdata.append('nme',nme)
    axios.post("http://localhost:3001/upload",formdata)
    .then(res=>console.log(res))
    .catch(err=>console.log(err))
  }
  function clicks(){
    console.log(dta)
  }
  useEffect(()=>{
    settst(testref.current.textContent)
  },[])

  useEffect(()=>{
    axios.get("http://localhost:3001/getdata")   
    .then(response=>response.data)
    .then(data=>setdta(data))
    .catch(err=>console.log(err))
  },[])
  //sending messages from here !!!!
  const socket=io.connect("http://192.168.29.204:3002")   //localhost  //192.168.29.204
  const sendmessage=()=>{
    console.log(sendmsg)
    socket.emit("send_message",{message:sendmsg})
  }
  useEffect(()=>{
    socket.on("recived_message",(data)=>{
      setrecm(data)
      console.log(data)
    })
  },[socket])
    return (<>
    <Nav/>
    <div id="left"> 
        <ul>
            <li><div id="left-circle">
              <Link to='/info' state={{names:datasss.name,photo:datasss.photo||defaultimages}}><img src={datasss.photo||defaultimages} alt="imgs" id="circle-imgs"/></Link></div>&nbsp; <h4 id="idiot" ref={testref}>{datasss.name}</h4></li>
            <li>&nbsp;<FaBrain size={25}/>&nbsp; gman ai</li>
            <li>&nbsp;<FaUserFriends size={25}/> &nbsp;friends</li>
            <li>&nbsp;<FaSave size={25}/>&nbsp; saved</li>
            <li>&nbsp;<FaVideo size={25}/> &nbsp;video</li>
            <li>&nbsp;<MdFeed size={25}/>&nbsp; feeds</li>
            <li>&nbsp;<RiMemoriesFill size={25}/>&nbsp; memories</li>
            <li>&nbsp;<MdGroups size={25}/>&nbsp; groups</li>
            <li>&nbsp;<FaLandmark size={25}/>&nbsp; marketplace</li>
            <li>&nbsp;<MdEmojiEvents size={25}/>&nbsp; events</li>
            
        </ul>
    </div>
    <div id="post-box">
        <div id="post-circle">
            <img src="./assets/cartoon.jpg" alt="imgs" id="circle-imgs"/>
        </div>
        <input type="text" id="post-text" placeholder="What's in your mind ?" onChange={e=>settwt(e.target.value)}/>
        <div id="photos"  onClick={handleDivClick}>Image/Video</div>
        <BsFileEarmarkImage id="post-icon"/>
        <input type="file" id="fls" ref={fileInputRef} accept="image/*,video/*" onChange={e=>setfiles(e.target.files[0])}/>
        <button id="post-btn" onClick={postdetails}>Post</button>
    </div>
    <div id="right">
      <input type="text" placeholder="find people....." id="chat-name"/>
      <h1>{recm}</h1>
      <input type="text" placeholder="message......" id="chat-message" onChange={(e)=>setsendmsg(e.target.value)}/>
      <button id="chat-send" onClick={sendmessage}>Send Message</button>
    </div>
   {dta.map((item)=>(
     <div id="box" key={item._id}>
      <div id="post-circle">
            <img src="./assets/cartoon.jpg" alt="imgs" id="circle-imgs"/>
        </div>
        <h3 id="post-name">{item.name}</h3>
        <p id="pst-text">{item.text}</p>
      <img src={"http://localhost:3001/asserts/"+item.image}  id="post-imgs"/>
      <div id="line"></div>
      <div id="post-interaction">
        <div id="like"><FaHeart id="post-like" onClick={()=>settrig(trig==0?1:0)} color={trig==1 ? "red" : "grey"} style={{cursor:"pointer"}}/>&nbsp; Like</div>
        <div id="comment"><FaRegComment id="post-comment"/>&nbsp; Comment</div>
      </div>
    </div>
   ))}
    </>)
}
export default Home





/*<div id="box">
      <div id="post-circle">
            <img src="./assets/cartoon.jpg" alt="imgs" id="circle-imgs"/>
        </div>
        <h3 id="post-name">Goutham Reddy</h3>
        <p id="pst-text">This is my first post</p>
      <img src="#"  id="post-imgs"/>
      <div id="line"></div>
      <div id="post-interaction">
        <div id="like"><FaHeart id="post-like" onClick={()=>settrig(trig==0?1:0)} color={trig==1 ? "red" : "grey"} style={{cursor:"pointer"}}/>&nbsp; Like</div>
        <div id="comment"><FaRegComment id="post-comment"/>&nbsp; Comment</div>
      </div>
    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    <div id="box">
      <div id="post-circle">
            <img src="./assets/cartoon.jpg" alt="imgs" id="circle-imgs"/>
        </div>
        <h3 id="post-name">Goutham Reddy</h3>
        <p id="pst-text">This is my first post</p>
      <img src="#"  id="post-imgs"/>
      <div id="line"></div>
      <div id="post-interaction">
        <div id="like"><FaHeart id="post-like" onClick={()=>settrig(trig==0?1:0)} color={trig==1 ? "red" : "grey"} style={{cursor:"pointer"}}/>&nbsp; Like</div>
        <div id="comment"><FaRegComment id="post-comment"/>&nbsp; Comment</div>
      </div>
    </div>*/