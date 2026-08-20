import { Box, styled } from "@mui/material";

export const HeroCard = styled(Box)`
    
    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;

    
`;

export const AvatarWrapper = styled(Box)`
    border: 5px solid #EAF4FF;
    border-radius: 50%;
    padding: 6px;
`;

export const UserName = styled("h2")`
    margin: 0;
    color: #1E293B;
    font-size: 40px;
    font-weight: 700;
    font-family: "Cormorant Garamond", serif;

`;

export const UserEmail = styled("p")`
    margin: 0;
    color: #64748B;
    font-size: 16px;
`;

export const MemberSince = styled("p")`
    margin: 0;
    color: #0D6EFD;
    font-weight: 600;
`;
export const InfoCard = styled(Box)`
    
    padding: 30px;
    
`;

export const CardTitle = styled("h2")`
    margin: 0 0 25px 0;
    color: #1E293B;
    font-size: 30px;
    font-family: "Cormorant Garamond", serif;

`;

export const InfoRow = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 0;
    border-bottom: 1px solid #ECECEC;

    &:last-of-type {
        border-bottom: none;
    }
`;

export const Label = styled("p")`
    font-size: 16px;
    color: #64748B;
    font-weight: 600;
    font-family: "Kumbh Sans", sans-serif;


`;

export const Value = styled("p")`
    font-size: 16px;
    color: #1E293B;
    font-weight: 500;
    font-family: "Kumbh Sans", sans-serif;

`;

export const EditButton = styled("button")`
    margin-top: 30px;
    width: 180px;
    height: 48px;
    border: none;
    border-radius: 12px;
    background: #0D6EFD;
    color: white;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
    border-radius: 50px;
    &:hover {
        background: #0056D2;
    }
`;
export const SecurityCardWrapper = styled(Box)`
    padding: 30px;
`;

export const ActionButton = styled("button")`
    margin-top: 25px;
    width: 220px;
    height: 50px;

    border: none;
    border-radius: 12px;

    background: #0D6EFD;
    color: white;

    font-size: 16px;
    font-weight: 600;

    cursor: pointer;

    transition: .3s;
    border-radius: 50px;
    &:hover{
        background:#0056D2;
    }
`;

export const LogoutButton = styled("button")`
    background-color: #FEF2F2;
    border: 1px solid #DC2626;
    color: #DC2626;
    font-weight: 600;
    text-transform: none;
    border-radius: 10px;
    font-size: 16px;
    padding: 15px;
    border-radius: 50px;
    margin-left: 20px;
    cursor: pointer;
    width: 180px;
    &:hover{
        background-color: #FEE2E2;
        border-color: #B91C1C;
    }
`;
export const AnimationWrapper = styled(Box)`
    width: 250px;
    margin: 0 auto;
`;
