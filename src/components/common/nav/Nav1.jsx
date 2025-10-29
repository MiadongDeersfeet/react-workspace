import './NavCss.css'
import { useNavigate, NavLink } from "react-router-dom";
import StyledNav from 'styled-components';
const Nav1 = () => {
    const navi = useNavigate();

    return ( <>
            <NavLink>Home</NavLink><br></br>
            <div id="nav">
            <a onClick={() => navi("/fusion")}>퓨전</a><br/>
            <a onClick={() => navi("/01")}>01</a><br/>
            <a onClick={() => navi("/02")}>02</a><br/>
            <a onClick={() => navi("/03")}>03</a><br/>
            <a onClick={() => navi("/input")}>input</a><br/>
            <a onClick={() => navi("/foods")}>부산</a><br/>
           </div>
            {/* <a onClick={() => navi("/*")}>존재하지 않는 페이지 입니다.</a> */}
           
           <StyledNav>
            <NavLink onClick={() => navi("/fusion")}>유즈네비 퓨전</NavLink>
            <NavLink onClick={() => navi("/01")}>유즈네비 01</NavLink>
            <NavLink onClick={() => navi("/02")}>짱구데이터</NavLink>
            <NavLink onClick={() => navi("/03")}>03</NavLink>
            </StyledNav>
</>
    )
}

export default Nav1;