import styled from "styled-components";

export const StyledP = styled.p`
    background-color: pink;
    color: black;
    width: 500px;
    height: 200px;
    line-height: 200px;
    border: 1px solid skyblue;

    &:hover {
        cursor: pointer;
        background-color: crimson;
    }
`;
export const StyledBlueP = styled.p`
    background-color: greenyellow;
    color: black;
    font-weight: 900;
`;