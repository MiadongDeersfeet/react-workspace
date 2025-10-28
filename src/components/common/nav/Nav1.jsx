
import { useNavigate, NavLink } from "react-router-dom";

const Nav1 = () => {
    const navi = useNavigate();

    return ( <>
            <NavLink>Home</NavLink>
            
            <a onClick={() => navi("/fusion")}>유즈네비 퓨전</a>
            <a onClick={() => navi("/01")}>유즈네비 01</a>
            <a onClick={() => navi("/fusion")}>퓨전</a>
            <a onClick={() => navi("01")}>01</a>
           
            <NavLink onClick={() => navi("/fusion")}>유즈네비 퓨전</NavLink>
            <NavLink onClick={() => navi("/01")}>유즈네비 01</NavLink>
            <NavLink onClick={() => navi("/02")}>짱구데이터</NavLink>
            <NavLink onClick={() => navi("/03")}>03</NavLink>
</>
    )
}

export default Nav1;