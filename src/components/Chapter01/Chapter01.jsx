import "./Chapter01.css";
import { StyledP, StyledBlueP } from "./Chapter01.styles";

const Chapter01 = () => {

    /*
        함수형 컴포넌트 사용 시 주의할 점

        1. 함수형 컴포넌트에서 return 시 반환할 ReactElement가 두 개 이상이라면
           반드시 하나 이상의 부모요소로 감싸주어야 한다.

        2. 감싸줄 태그가 존재하지 않는다면 보편적으로 빈 태그 <></>로 감싸주거나
           리액트에서 제공해주는 Fragment 컴포넌트를 사용해야한다.
    */ 
   
 return (
    <>
        <p style={{color:"blue", backgroundColor:"green"}}>
            스타일 입히는 방법 1.
        </p>
        <p className="styled-p">
            스타일 입히는 방법 2.
        </p>
        <StyledP>전하~스타일드 컴포넌트로 스타일을 입혀봤습니다.</StyledP>
        <StyledBlueP>경의 뜻대로 하시오~</StyledBlueP>
    </>
    );
};

export default Chapter01;