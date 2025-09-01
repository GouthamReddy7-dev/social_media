import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import axios from "axios"
import { FaHeart } from "react-icons/fa"
import { FaRegComment } from "react-icons/fa"
import defaultimages from './assets/defaultpics.jpg'
function Info(){
    const refs=useRef()
    const [postsdata,setpostsdata]=useState([])
    const [trig,settrig]=useState(0)

    const show_info_posts=()=>{
        console.log(refs.current.textContent)
        axios.post("http://localhost:3001/info-data",{name:dtsss.names})
        .then(result=>{
            console.log(result.data)
        setpostsdata(result.data)})
    }
    useEffect(()=>{
        show_info_posts()
    },[])
    const location=useLocation()
    const dtsss=location.state||[]
    const dict={
        name:dtsss.names
    }
    return(<>
    <img src={dtsss.photo} alt="profile"  id="profile-info-pic-img"/>
    <h1 id="info-name" ref={refs}>{dtsss.names}</h1>
    <div id="info-line"></div>
    <button onClick={show_info_posts}>Click me !</button>
     {postsdata.map((item)=>(
        <div id="box" key={item._id}>
            <div id="post-circle">
            <img src={dtsss.photo} alt="imgs" id="circle-imgs"/>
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
    </>
    )
}
export default Info 

/*statess={{name:datasss.name,photo:datasss.photo||defaultimages}} */


/*<div id="box" key={item._id}>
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
    
    
    
    
    
    
    
    
    
    
    <div key={item._id}>
            <h1>{item.name}</h1>
            <h1>{item.text}</h1>
        </div>*/