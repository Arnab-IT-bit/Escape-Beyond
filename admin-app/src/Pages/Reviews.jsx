import { useEffect, useState } from "react";
import { getAllBookings } from "../apis/bookingApis";

import { Button, Rating, Tooltip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";
import { Box, Typography, TextField } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import IconButton from "@mui/material/IconButton";
import { deleteReview, getAllReviews } from "../apis/reviewApis";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ViewReviewDialog from "../component/ReviewDialogs/ViewReviewDialog";
import DeleteReview from "../component/ReviewDialogs/DeleteReview";
import { useSnackbar } from "../component/Alearts/SnackbarContext";


export default function Reviews() {
    // for the dialog box
    const {showSnackbar} = useSnackbar();
    const [openView, setOpenView] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null)
    const handleView = (review) => {
        setOpenView(true)
        setSelectedReview(review);
    }
    const handleViewClose = () => {
        
        setOpenView(false)
        setSelectedReview(null)
        
    }

    const [reviews, setReviews] = useState([]);
    const fetchRivews = async () => {
        try {
            const response = await getAllReviews();
            setReviews(response.review)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchRivews()
    }, [])

const columns = [
    {
        field: "reviewId",
        headerName: "Review ID",
        flex: 1.3,
        renderCell: (params) => (
            highlightText(params.value, searchTerm)
        )
    },
    {
        field: "userName",
        headerName: "User",
        flex: 1,
        renderCell: (params) => (
            highlightText(params.value, searchTerm)
        )
    },
    {
        field: "hotelName",
        headerName: "Hotel",
        flex: 1.2,
        renderCell: (params) => (
            highlightText(params.value, searchTerm)
        )
    },
    {
        field: "rating",
        headerName: "Rating",
        flex: .9,
        renderCell: (params) => (
            <Rating
                value={params.value}
                readOnly
                size="small"
            />
        )
    },
    {
        field: "comment",
        headerName: "Comment",
        flex: 2,
        renderCell: (params) => (
            params.value.length > 40
                ? params.value.substring(0, 40) + "..."
                : params.value
        )
    },
    {
        field: "createdAt",
        headerName: "Created",
        flex: 1,
    },
    {
        field: "action",
        headerName: "Action",
        flex: .8,
        sortable: false,
        renderCell: (params) => (
            <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                    onClick={() => handleView(params.row.originalReview)}
                >
                    <VisibilityOutlinedIcon/>
                   
                </IconButton>

                <IconButton
                    color="error"
                    onClick={() => {handleDeleteOpen(params.row.originalReview)}}
                >
                    <DeleteOutlineOutlinedIcon/>
                </IconButton>
            </Box>
        )
    }
];
const rows = reviews.map((review) => ({
    id: review._id,
    reviewId: review._id.slice(-8).toUpperCase(),
    userName: review.user.userName,
    email: review.user.email,
    hotelName: review.hotel.name,
    rating: review.rating,
    comment: review.comment,
    createdAt: new Date(review.createdAt).toLocaleDateString(),
    originalReview: review,
}));    

// search bar 
const [searchTerm, setSearchTerm] = useState("");
const filteredRows = rows.filter((row) => row.reviewId.toLowerCase().includes(searchTerm.toLowerCase()))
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

const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10
})

// for delete 

const [openDelete, setOpenDelete] = useState(false);
const handleDeleteOpen = (review) => {
    setOpenDelete(true)
    setSelectedReview(review)
}

const handleDeleteClose = () => {
    setOpenDelete(false)
    
} 
const handleDelete = async(review) => {
    try {
        await deleteReview(review._id);
        fetchRivews()
        setOpenDelete(false)
        setReviews(null)
        showSnackbar("Review Deleted", "error")
    } catch (error) {
        console.log(error)
    }
}
  return (
    <>
            <ReviewWrapper>
    
                <PageTitle>
                    Review Management
                </PageTitle>
    
                <PageSubtitle>
                    View and manage every  reviews made on Escape Beyond.
                </PageSubtitle>
    
                <TopBar>
    
                    <SearchField
                        placeholder="Search booking ..."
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
    
            </ReviewWrapper>
             <ViewReviewDialog open={openView} handleClose={handleViewClose} selectedReview={selectedReview}/>
             <DeleteReview open={openDelete} onClose={handleDeleteClose} selectedReview={selectedReview} handleDelete={() => handleDelete(selectedReview)}/>
           
    </>
  )
}
const ReviewWrapper = styled(Box)`
    padding: 30px;
    background: #f8fafc;
    min-height: 100vh;
`
export const PageTitle = styled(Typography)`
    font-family: "Cormorant Garamond", serif;
    font-size: 42px;
    font-weight: 700;
    color: #14213d;
`;
export const PageSubtitle = styled(Typography)`
    font-family: "Kumbh Sans", sans-serif;
    font-size: 17px;
    color: #6b7280;
    margin-top: 8px;
    margin-bottom: 30px;
`;

export const TopBar = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    gap: 20px;
    flex-wrap: wrap;
`;

export const SearchField = styled(TextField)`
    width: 350px;

    .MuiOutlinedInput-root{
        border-radius:14px;
        font-family:"Kumbh Sans",sans-serif;
        background:white;
    }
`;

export const TableWrapper = styled(Box)`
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