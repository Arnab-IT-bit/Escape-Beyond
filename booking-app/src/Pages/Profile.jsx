
import { styled,Box } from "@mui/material";
import { ContainerWrapper } from "../Common/ContainerWrapper";
import ProfileHero from "../Components/Profile/ProfileHero";
import PersonalInfo from "../Components/Profile/PersonalInfo";
import SecurityCard from "../Components/Profile/SecurityCard";
import ProfileAnimation from "../Components/Profile/ProfileAnimation";
import Header from "../Components/Header/Header";

const Profile =() => {
    const user = JSON.parse(localStorage.getItem("user"));
    return (

        <ProfileWrapper>
            <HeaderWrapper>
                    <ContainerWrapper>
                        <Header/>
                    </ContainerWrapper>
            </HeaderWrapper>
            <ContainerWrapper>
        

                <TopSection>
                    <ProfileHero user={user} />

                    <ProfileAnimation />
                </TopSection>
                <Box className = "border-divider">

                </Box>
                <PersonalInfo user = {user} />
                <Box className = "border-divider">

                </Box>
                <SecurityCard/>
            

            </ContainerWrapper>
        </ProfileWrapper>
        
    )
}
export default Profile;

const ProfileWrapper = styled(Box)`
    .border-divider{
        border: 1px dashed #d2c6c6;
    }
    margin-bottom: 70px;
`
export const TopSection = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;

    margin-bottom: 50px;

    @media (max-width: 900px) {
        flex-direction: column;
    }
`;
const HeaderWrapper = styled(Box)`
    background-color: #79d9ff;
`