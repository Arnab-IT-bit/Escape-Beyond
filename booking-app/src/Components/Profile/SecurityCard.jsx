import React from "react";
import { useNavigate } from "react-router-dom";

import {
    SecurityCardWrapper,
    CardTitle,
    InfoRow,
    Label,
    Value,
    ActionButton,
    LogoutButton
} from "./Profile.styles";

function SecurityCard() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (

        <SecurityCardWrapper>

            <CardTitle>
                Security
            </CardTitle>

            <InfoRow>

                <Label>Password</Label>

                <Value>••••••••••</Value>

            </InfoRow>

            <ActionButton>

                Change Password

            </ActionButton>

            <LogoutButton
                onClick={handleLogout}
                
            >
                Logout
            </LogoutButton>

        </SecurityCardWrapper>

    );
}

export default SecurityCard;