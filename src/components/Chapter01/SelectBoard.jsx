import { Fragment } from "react";
import { StyledBlueP, StyledP } from "./Chapter01.styles";

const SelectBoard = () => {
    // AJAX 요청을 보내서 응답이 왔다고 가정
    const obj = {
        boardTitle : "커피를 부르는 여러가지 단어",
        boardContent: "커피, 카페, 가베, 꺼흐와, 코히",
        boardWriter: "커피왕"
    };

    return (
        <>
            <StyledBlueP>{obj.boardTitle}</StyledBlueP>
            <StyledP>{obj.boardContent}</StyledP>
            <p className="styled-p">{obj.boardWriter}</p>
        </>
    );
};

export default SelectBoard;