import React from "react";
import {
    InfoCard,
    CardTitle,
    InfoRow,
    Label,
    Value,
    EditButton
} from "./Profile.styles";

function PersonalInfo({ user }) {
    return (
        <InfoCard>

            <CardTitle>
                Personal Information
            </CardTitle>

            <InfoRow>
                <Label>Name</Label>
                <Value>{user.userName}</Value>
            </InfoRow>

            <InfoRow>
                <Label>Email</Label>
                <Value>{user.email}</Value>
            </InfoRow>

            <InfoRow>
                <Label>Role</Label>
                <Value>{user.role}</Value>
            </InfoRow>

            <EditButton>
                Edit Profile
            </EditButton>

        </InfoCard>
    );
}

export default PersonalInfo;