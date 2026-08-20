import React from "react";
import Lottie from "lottie-react";

import airplaneAnimation from "../../assets/lottie/airplane.json";

import { AnimationWrapper } from "./Profile.styles";

function ProfileAnimation() {
    return (
        <AnimationWrapper>
            <Lottie
        animationData={airplaneAnimation}
        loop
        style={{
          width: "550px",
          height: "550px",
        }}
      />
        </AnimationWrapper>
    );
}

export default ProfileAnimation;