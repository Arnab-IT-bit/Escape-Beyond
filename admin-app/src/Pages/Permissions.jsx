import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";

import {
    Checkbox,
    TableBody,
    TableHead,
    TableRow,
    Box,
    Typography,
    TableContainer,
    Table,
    TableCell,
    Button,
    TextField,
    Pagination
} from "@mui/material";
import { getPermissions, updatePermissions } from "../apis/permissionApis";
import { useSnackbar } from "../component/Alearts/SnackbarContext";

export default function Permissions() {

    const {showSnackbar} = useSnackbar()

    const roles = ["Super admin", "Admin", "Manager", "User", "Content Manager", "Support Staff"];

const permissions = [

    "dashboard.view",

    "users.view",
    "users.role.update",
    "user.block",
    "user.delete",

    "hotel.view",
    "hotel.create",
    "hotel.update",
    "hotel.delete",

    "booking.view",
    "booking.create",
    "booking.cancel",
    "booking.invoice",
    "booking.admin.view",

    "review.view",
    "review.create",
    "review.update",
    "review.delete",
    "review.admin.view",

    "blog.view",
    "blog.create",
    "blog.update",
    "blog.delete",

    "destination.view",
    "destination.create",
    "destination.update",
    "destination.delete",

    "homepage.hero.view",
    "homepage.hero.update",

    "homepage.intro.view",
    "homepage.intro.update",

    "homepage.contact.view",
    "homepage.contact.update",

    "payment.create",
    "payment.verify",
    "payment.invoice.send",

    "permission.view",
    "permission.update"

];

    const [rolePermission, setRolePermission] = useState({}); // dictionary
    const [orginalRolePermission, setOriginalRolePermission] = useState({});
    const [searchPermission, setSearchPermission] = useState("");
    const [page, setPage] = useState(1);
    const rowsPerPage = 10;

    const fetchPermission = async() => {
        try {
            const response = await getPermissions();
            const permissionMap = {}; // it is a dictionary (key, value)
            // permissions is an array of object
            response.permissions.forEach((item) => {
                permissionMap[item.role] = item.permissions
            }) 
            setRolePermission(permissionMap)
            // save original copy ...create a deep copy because arrays are ref type
            setOriginalRolePermission(JSON.parse(JSON.stringify(permissionMap)))
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchPermission()
    }, [])

    const isChanged = JSON.stringify(rolePermission) !== JSON.stringify(orginalRolePermission)
    // update permissions
    const handlePermissionChange = (role, permission) => {
        try {
            setRolePermission((prev) => {
                const currentPermissions = prev[role] || [];
                const updatedPermissions = currentPermissions.includes(permission) ? currentPermissions.filter((item) => item !== permission) : [...currentPermissions, permission]

                return {
                    ...prev, 
                    [role] : updatedPermissions
                }
            })

            
        } catch (error) {
            console.log(error)
        }
    }
    const handleSave = async() => {
        try {

            for(const role in rolePermission) {
                await updatePermissions(role, rolePermission[role])
            }
            setOriginalRolePermission(
                JSON.parse(JSON.stringify(rolePermission))
            );

            showSnackbar("Permissions Updated Successfully");
            
        } catch (error) {
            console.log(error)
        }
    }
    const filteredPermission = permissions.filter(permission => permission.toLocaleLowerCase().includes(searchPermission.toLocaleLowerCase()))

    const paginatedPermissions = filteredPermission.slice(
        (page-1)* rowsPerPage, page* rowsPerPage
    )

    return (
        <PermissionWrapper>

            <PageTitle>
                Roles & Permissions
            </PageTitle>
            <LowerTitle>
                <TextField  
                    
                    size="small"
                    label = "Search by Permission"
                    placeholder="e.g hotel.view"
                    value={searchPermission}
                    
                    onChange={(e) => {
                        setSearchPermission(e.target.value)
                        setPage(1)
                    }}
                    
                />
                <SaveButton
                onClick={handleSave}
                disabled = {!isChanged}
                >
                    Save Changes
                </SaveButton>
            </LowerTitle>

            <TableContainerStyled>

                <StyledTable >

                    <TableHead sx={{background:"#1976d2"}}>

                        <TableRow>

                            <StyledHeadCell>
                                Permission
                            </StyledHeadCell>

                            {
                                roles.map((role) => (

                                    <StyledHeadCell
                                        key={role}
                                        align="center"
                                    >
                                        {role}
                                    </StyledHeadCell>

                                ))
                            }

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {
                            paginatedPermissions.map((permission) => (

                                <TableRow key={permission}>

                                    <StyledCell>

                                        {permission}

                                    </StyledCell>

                                    {
                                        roles.map((role) => (

                                            <StyledCell
                                                key={role}
                                                align="center"
                                            >

                                                <Checkbox checked = {
                                                    rolePermission[role]?.includes(permission) || false
                                                }
                                                onChange={() => handlePermissionChange(role, permission)}
                                                />

                                            </StyledCell>

                                        ))
                                    }

                                </TableRow>

                            ))
                        }

                    </TableBody>

                </StyledTable>

            </TableContainerStyled>
            <Box
                display="flex"
                justifyContent="center"
                mt={3}
            >
                <Pagination
                    page={page}
                    count={Math.ceil(filteredPermission.length / rowsPerPage)}
                    onChange={(e, value) => setPage(value)}
                    color="primary"
                />
            </Box>

        </PermissionWrapper>
    );
}
export const PermissionWrapper = styled(Box)`
    padding:24px;
`;

export const PageTitle = styled(Typography)`
    font-size:34px;
    font-weight:700;
    margin-bottom:25px;
    font-family:"Cormorant Garamond";
`;

export const TableContainerStyled = styled(TableContainer)`
    border-radius:14px;
    background:white;
`;

export const StyledTable = styled(Table)``;

export const StyledHeadCell = styled(TableCell)`
    font-weight:700;
    font-family:"Cormorant Garamond";
    font-size:17px;
    color: #ffffff;
`;

export const StyledCell = styled(TableCell)`
    font-family:"Kumbh Sans";
`;
const SaveButton = styled(Button)`
    margin-top:25px;
    background:#1976d2;
    color:white;
    text-transform:none;
    font-weight:600;
    padding:10px 28px;
    border-radius:10px;
    margin-bottom: 10px;
    &:hover{
        background:#1565c0;
    }
`;
const LowerTitle = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: space-between;
`