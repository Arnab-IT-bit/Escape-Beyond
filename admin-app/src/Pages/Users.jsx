import { useEffect, useState } from "react";
import { getAllBookings } from "../apis/bookingApis";
import BookingStatusChip from "../component/BookingStatusChip";
import { Button, Chip, Tooltip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";
import { Box, Typography, TextField } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import IconButton from "@mui/material/IconButton";
import BookingDetailsDialog from "../component/BookingDetailsDialog/BookingDetailsDialog";
import { deleteUser, getAllUsers, toggleBlockUser } from "../apis/userApis";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import BlockUserDialog from "../component/UserDialog/BlockUserDialog";
import UserDetailsDialog from "../component/UserDialog/UserDetailsDialog";
import DeleteUserDialog from "../component/UserDialog/DeleteUserDialog";
import { useSnackbar } from "../component/Alearts/SnackbarContext";




export default function Users() {
const [users, setUsers] = useState([])
const [seletedUser, setSelectedUser] = useState(null)
const [blockOpen, setBlockOpen] = useState(false)
const [viewOpen, setViewOpen] = useState(false);
const [deleteOpen, setDeleteOpen] = useState(false)
const {showSnackbar} = useSnackbar()




const columns = [
    {
        field: "userId",
        headerName: "User ID",
        flex: 1.3,
        renderCell: (params) => (
            highlightText(params.value, searchTerm)
        )
    },
    {
        field: "userName",
        headerName: "Name",
        flex: 1,
    },
    {
        field: "email",
        headerName: "Email",
        flex: 1.5,
    },
    
    
    
    {
        field: "action",
        headerName: "Action",
        flex: .8,
        renderCell: (params) => (
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Tooltip title="View User">
                            <IconButton onClick={() => {setSelectedUser(params.row);setViewOpen(true)}}>
                                <VisibilityOutlinedIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title={params.row.isBlocked ? "Unblock User" : "Block User"}>
                            <IconButton
                                color={params.row.isBlocked ? "success" : "error"}
                                onClick={() => {
                                    setSelectedUser(params.row);
                                    setBlockOpen(true)
                                }}
                            >
                                {params.row.isBlocked ? (
                                    <LockOpenIcon />
                                ) : (
                                    <BlockIcon />
                                )}
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User">
                            <IconButton
                                color="error"
                                onClick={() => {setDeleteOpen(true); setSelectedUser(params.row)}}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
    }
];
const rows = users?.map((user) => ({
    id: user._id,
    userId: user._id.slice(-8).toUpperCase(),
    userName: user.userName,
    email: user.email,
    role: user.role,
    isBlocked: user.isBlocked,
    isDelete: user.isDeleted,
    dateJoined: user.createdAt,
    originalUser: user
}));

const fetchUsers = async () => {
    try {
       const response = await getAllUsers();
       const onlyUsers = response.users.filter((user) => user.role === "User" && !user.isDeleted)
       setUsers(onlyUsers) 
    } catch (error) {
        console.log(error)
    }
}

useEffect(() => {
    fetchUsers();
},[])

const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10
})

//search bar
const [searchTerm, setSearchTerm] = useState("");

const filteredRows = rows.filter((row) => row.userId.toLowerCase().includes(searchTerm.toLowerCase()))
const highlightText = (text, search) => {
    if (!search) return text;

    const regex = new RegExp(`(${search})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
        part.toLowerCase() === search.toLowerCase() ? (
            <Highlight key={index}>{part}</Highlight>
        ) : (
            part
        )
    );
};

const handleBlock = async() => {
    try {
        await toggleBlockUser(seletedUser.id);
        await fetchUsers()
        setBlockOpen(false)
        setSelectedUser(null);
        if(!seletedUser.isBlocked) {
            showSnackbar("User Blocked", "error")
        }
        else{
            showSnackbar("User unblocked")
        }
    } catch (error) {
        console.log(error)
        console.log(error.response);
        console.log(error.response?.status);
        console.log(error.response?.data);
    }
}

// delete user
const handleDelete = async() => {
    try {
        await deleteUser(seletedUser.id);
        await fetchUsers();
        setDeleteOpen(false)
        showSnackbar("User Temporarily deleted", "error")
        
    } catch (error) {
        console.log(error)
    }
}



  return (
    <>
            <UserWrapper>
    
                <PageTitle>
                    User Management
                </PageTitle>
    
                <PageSubtitle>
                    View and manage every user on Escape Beyond.
                </PageSubtitle>
    
                <TopBar>
    
                    <SearchField
                        placeholder="Search user ..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
    
                </TopBar>
    
                <TableWrapper>
    
                    <StyledDataGrid
                        rows={filteredRows}
                        columns={columns}
                        pagination
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        pageSizeOptions={[10,20,50]}    
                    />
    
                </TableWrapper>

                <BlockUserDialog open={blockOpen} onClose={() => setBlockOpen(false)} user={seletedUser} handleBlock={handleBlock}/>
                <UserDetailsDialog open={viewOpen} onClose={() => setViewOpen(false)} user={seletedUser}/>  
                <DeleteUserDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} onDelete={handleDelete} />     
    
            </UserWrapper>
           
    </>
  )
}
const UserWrapper = styled(Box)`
    padding: 30px;
    background: #f8fafc;
    min-height: 100vh;
`
const PageTitle = styled(Typography)`
    font-family: "Cormorant Garamond", serif;
    font-size: 42px;
    font-weight: 700;
    color: #14213d;
`;
const PageSubtitle = styled(Typography)`
    font-family: "Kumbh Sans", sans-serif;
    font-size: 17px;
    color: #6b7280;
    margin-top: 8px;
    margin-bottom: 30px;
`;
const TopBar = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    gap: 20px;
    flex-wrap: wrap;
`;
const SearchField = styled(TextField)`
    width: 350px;

    .MuiOutlinedInput-root{
        border-radius:14px;
        font-family:"Kumbh Sans",sans-serif;
        background:white;
    }
`;
const TableWrapper = styled(Box)`
    background: white;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0,0,0,.06);
`;
export const StyledDataGrid = styled(DataGrid)`

    border:none;

    font-family:"Kumbh Sans",sans-serif;

.MuiDataGrid-columnHeaders {
    background-color: #14213d !important;
    color: #ffffff !important;
   
}

.MuiDataGrid-columnHeader {
    background-color: #1976d2 !important;
}

.MuiDataGrid-columnHeaderTitle {
    color: #ffffff !important;
    font-weight: 700 !important;
    font-size: 15px;
    margin-right: 10px;
}
.MuiDataGrid-columnHeaderTitleContainer {
    display: flex;
    align-items: center;
    gap: 8px;
}
.MuiDataGrid-menuIconButton {
    color: #ffffff !important;
}

.MuiDataGrid-menuIcon {
    color: #ffffff !important;
}

.MuiDataGrid-iconSeparator {
    display: none;
}
    .MuiDataGrid-cell{
        border-bottom:1px solid #eef2f7;
        display:flex;
        align-items:center;
        font-size:14px;
    }
    .MuiDataGrid-row{
        transition:.2s;
    }
    .MuiDataGrid-row:hover{
        background:#f8fbff;
    }
    .MuiDataGrid-footerContainer{
        font-family:"Kumbh Sans",sans-serif;
    }
    .MuiDataGrid-footerContainer{
    font-family: "Kumbh Sans", sans-serif;
    min-height: 65px;
    border-top: 1px solid #e5e7eb;
}

.MuiTablePagination-root{
    font-family: "Kumbh Sans", sans-serif;
}

.MuiTablePagination-selectLabel,
.MuiTablePagination-displayedRows{
    font-family: "Kumbh Sans", sans-serif;
    font-weight: 500;
}

.MuiTablePagination-actions button{
    color: #14213d;
}

`;
export const Highlight = styled("span")`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    background: #fff3a3;
    color: #000;

    padding: 2px 4px;
    border-radius: 3px;

    font-weight: 700;
    font-size: inherit;
    line-height: 1;

    height: 20px;
               
`;