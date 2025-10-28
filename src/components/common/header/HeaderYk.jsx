import "./HeaderYk.css";
import { useNavigate } from "react-router-dom";
import {StyledNav, NavLink } from "./Nav-styles";
const HeaderYk = () => {
    const navi = useNavigate();
    
    return (
        
        <>
        
            <div id="wrap">
                
                    <div id="logo">
                        <p>NewSong<br /> 
                        LightHouse
                        </p>
                    </div>
                    <StyledNav>
                    <div id="navbar">
                        <ul id="menu">
                        <NavLink onClick={() => navi("/fusion")}>일반게시판</NavLink>
                        <NavLink onClick={() => navi("/01")}>사진게시판</NavLink>
                        <li><a href="#">마이페이지</a></li>
                        <NavLink onClick={() => navi("/02")}>02</NavLink>
                        </ul>
                    </div>
                    <div id="space">
                        <a href="#">회원가입</a>
                        <hr />
                        <a href="#">로그인</a>
                    </div>

               </StyledNav>
           
            </div>
        
        </>
    );
};

export default HeaderYk;