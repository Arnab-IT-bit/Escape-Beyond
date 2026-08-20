import React from "react";
import { Avatar } from "@mui/material";
import {
    HeroCard,
    AvatarWrapper,
    UserName,
    UserEmail,
    MemberSince
} from "./Profile.styles";

function ProfileHero({ user }) {

    return (
        <HeroCard>

            <AvatarWrapper>

                <Avatar
                    sx={{
                        width: 100,
                        height: 100,
                        fontSize: 40,
                        bgcolor: "#0D6EFD"
                    }}
                >
                    {user?.userName?.charAt(0).toUpperCase()}
                </Avatar>

            </AvatarWrapper>

            <UserName>
                {user?.userName}
            </UserName>

            <UserEmail>
                {user?.email}
            </UserEmail>

            <MemberSince>
                Welcome to Travel Booking
            </MemberSince>

        </HeroCard>
    );
}

export default ProfileHero;