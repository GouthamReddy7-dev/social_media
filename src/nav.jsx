import { FaHome } from "react-icons/fa"
import { MdOutlineOndemandVideo } from "react-icons/md"
import { MdGroups2 } from "react-icons/md"
import { TbPuzzle2 } from "react-icons/tb"
function Nav(){
    return(<>
    <div id="navs">
        <ul>
            <li style={{color:"gray"}}><FaHome/></li>
            <li style={{color:"gray"}}><MdOutlineOndemandVideo/></li>
            <li style={{color:"gray"}}><MdGroups2/></li>
            <li style={{color:"gray"}}><TbPuzzle2/></li>
            </ul>
            </div>
            </>)
}
export default Nav