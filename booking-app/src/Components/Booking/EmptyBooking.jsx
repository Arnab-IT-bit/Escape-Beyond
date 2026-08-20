import React from "react";
import Lottie from "lottie-react";

import emptyBooking from "../../assets/lottie/embtycart.json";


import { Box, styled } from "@mui/material";

function EmptyBooking() {
    return (
        <AnimationWrapper>
            <Lottie
        animationData={emptyBooking}
        loop
        style={{
          width: "500px",
          height: "500px",
        }}
      />
        </AnimationWrapper>
    );
}

export default EmptyBooking;
export const AnimationWrapper = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;
    
`;
