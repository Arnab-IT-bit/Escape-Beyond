import React from "react";
import Lottie from "lottie-react";

import bookingAnimation from "../../assets/lottie/bookingPage.json";


import { Box, styled } from "@mui/material";

function BookingAnimation() {
    return (
        <AnimationWrapper>
            <Lottie
        animationData={bookingAnimation}
        loop
        style={{
          width: "500px",
          height: "500px",
        }}
      />
        </AnimationWrapper>
    );
}

export default BookingAnimation;
export const AnimationWrapper = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;
    
`;
