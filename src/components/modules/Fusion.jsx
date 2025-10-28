import Beginning from "./Beginning";
import Button from "./Button";
import Coffee from "./Coffee";
import FirstComponent from "./FirstComponent"
import History from "./history";
import Languages from "./Languages";
import { WhatIsJSX, WhatIsReact } from "./WhatIs"

const Fusion = () => {
    /* 
        실습 : 함수형 컴포넌트 10개 만들어서 요리조리 조립해서 화면에 렌더힝 해보기 시작 (제한시간 10분)
    */   
    return (
        <>
            <FirstComponent />
            <WhatIsReact />
            <WhatIsJSX />
            <Button />
            <hr />
            <Beginning />
            <Languages />
            <Coffee />
            <History />
        </>
        
    );
};

export default Fusion;