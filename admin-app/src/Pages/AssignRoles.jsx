import React, { useEffect, useState } from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    Chip,
    MenuItem,
    Pagination,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import { getAllUsers } from "../apis/userApis";
import styled from "@emotion/styled";
import { updateRoles } from "../apis/userApis";

import { useSnackbar } from "../component/Alearts/SnackbarContext";

const AssignRoles = () => {
    const {showSnackbar} = useSnackbar()
    const [users, setUsers] = useState([]);
    const fetchUser = async () => {
        try {
            const response = await getAllUsers();
            const exceptDelete = response.users.filter((user) => !user.isDeleted)
            setUsers(exceptDelete)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetchUser()
    },[])

    const roles = ["Admin","Super admin", "User","Manager","Content Manager","Support Staff"]
    const [selectedRole, setSelectedRole] = useState({})
    const handleRoleChange = (id, role) => {
        setSelectedRole((prev) => ({
            ...prev,
            [id] : role
        }))
    }

    const handleSave = async (id) => {
        try {
            await updateRoles(id, selectedRole[id])
            fetchUser();
            showSnackbar("Role updated Successfully");
        } catch (error) {
            console.log(error)
        }
    }


    const [search, setSearch] = useState("")

    const filteredUsers = users.filter((user) => {
        const keywords = search.toLowerCase();
        return (
            user.userName.toLowerCase().includes(keywords) ||
            user.email.toLowerCase().includes(keywords) ||
            user.role.toLowerCase().includes(keywords)
        )
    })
    const [page, setPage] = useState(1);
    const rowsPerPage = 8;
    const paginatedUsers = filteredUsers.slice((page-1)* rowsPerPage , page* rowsPerPage)

    return(
        <AssignRoleWrapper>

            <PageTitle>
                Assign Roles
            </PageTitle>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >
                <TextField
                    label="Search"
                    placeholder="Search by name, email or role..."
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{
                        width: 350
                    }}
                />
            </Box>
            <TableContainer>

                <StyledTable>

                    <TableHead>

                        <TableRow>

                            <StyledHeadCell>User</StyledHeadCell>
                            <StyledHeadCell>Email</StyledHeadCell>
                            <StyledHeadCell>Current Role</StyledHeadCell>
                            <StyledHeadCell>Assign Role</StyledHeadCell>
                            <StyledHeadCell align="center">
                                Action
                            </StyledHeadCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {paginatedUsers.map((user) => (

                            <TableRow key={user._id}>

                                <StyledCell>

                                    <UserWrapper>

                                        <StyledAvatar>
                                            {user.userName.charAt(0)}
                                        </StyledAvatar>

                                        <UserName>
                                            {user.userName}
                                        </UserName>

                                    </UserWrapper>

                                </StyledCell>

                                <StyledCell>
                                    {user.email}
                                </StyledCell>

                                <StyledCell>
                                    <Chip label={user.role}/>
                                </StyledCell>

                                <StyledCell>

                                    <StyledSelect
                                        value={selectedRole[user._id] || user.role}
                                        onChange={(e) =>
                                            handleRoleChange(user._id, e.target.value)
                                        }
                                    >

                                        {
                                            roles.map((role) => (

                                                <MenuItem
                                                    key={role}
                                                    value={role}
                                                >
                                                    {role}
                                                </MenuItem>

                                            ))
                                        }

                                    </StyledSelect>

                                </StyledCell>

                                <StyledCell align="center">

                                    <SaveButton
                                        onClick={() => handleSave(user._id)}
                                    >
                                        Save
                                    </SaveButton>

                                </StyledCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </StyledTable>

            </TableContainer>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 3
                }}
            >
                <Pagination
                    page={page}
                    count={Math.ceil(filteredUsers.length / rowsPerPage)}
                    onChange={(e, value) => setPage(value)}
                    color="primary"
                />
            </Box>

        </AssignRoleWrapper>
    )
}
export default AssignRoles


export const AssignRoleWrapper = styled(Box)`
    padding:24px;
`;

export const PageTitle = styled(Typography)`
    font-family:"Cormorant Garamond";
    font-size:34px;
    font-weight:700;
    margin-bottom:25px;
`;

export const StyledTable = styled(Table)`
`;

export const StyledHeadCell = styled(TableCell)`
    font-family:"Kumbh Sans";
    font-weight:700;
`;

export const StyledCell = styled(TableCell)`
    font-family:"Kumbh Sans";
`;

export const UserWrapper = styled(Box)`
    display:flex;
    align-items:center;
    gap:15px;
`;

export const StyledAvatar = styled(Avatar)`
    background:#1976d2;
`;

export const UserName = styled(Typography)`
    font-family:"Kumbh Sans";
    font-weight:600;
`;
export const StyledSelect = styled(Select)`
    width:180px;

    font-family:"Kumbh Sans";

    .MuiOutlinedInput-notchedOutline{
        border-radius:10px;
    }

    .MuiSelect-select{
        padding:10px 14px;
    }
`;
const SaveButton = styled(Button)`
    background:#1976d2;
    color:white;
    text-transform:none;
    font-family:"Kumbh Sans";
    font-weight:600;
    border-radius:8px;
    padding:8px 18px;

    &:hover{
        background:#1565c0;
    }
`;