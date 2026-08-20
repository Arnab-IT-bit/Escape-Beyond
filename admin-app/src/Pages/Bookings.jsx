import { useEffect, useState } from "react";
import { getAllBookings } from "../apis/bookingApis";
import BookingStatusChip from "../component/BookingStatusChip";
import { Button, Tooltip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";
import { Box, Typography, TextField } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import IconButton from "@mui/material/IconButton";
import BookingDetailsDialog from "../component/BookingDetailsDialog/BookingDetailsDialog";



export default function Bookings() {

    const [bookings, setBookings] = useState([]);
    // booking dialog

const [openDialog, setOpenDialog] = useState(false)
const [selectedBooking, setSelectedBooking] = useState(null)

    const fetchBookings = async () => {
        try {
            const response = await getAllBookings();
            setBookings(response.bookings);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);


const columns = [
    {
        field: "bookingId",
        headerName: "Booking ID",
        flex: 1.3,
        renderCell: (params) => (
            highlightText(params.value, searchTerm)
        )
    },
    {
        field: "guest",
        headerName: "Guest",
        flex: 1,
    },

    {
        field: "hotel",
        headerName: "Hotel",
        flex: 1,
    },

    

    {
    field: "totalPrice",
    headerName: "Amount",
    flex: 1,
    

    valueFormatter: (value) => `₹${value}`,

    sortComparator: (v1, v2) => Number(v1) - Number(v2),
},

    {
        field: "bookingStatus",
        headerName: "Status",
        flex: 1,

        renderCell: (params) => (

            <BookingStatusChip
                status={params.value}
            />

        ),
    },

    {
        field: "paymentStatus",
        headerName: "Payment",
        flex: 1,
    },

    {
        field: "action",
        headerName: "Action",
        sortable: false,
        flex: 1,

        renderCell: (params) => (

            
                <ViewIconButton>
                    <Button variant="outlined" onClick={() => {
                        setOpenDialog(true)
                        setSelectedBooking(params.row.originalBooking)
                    }}>
                        <VisibilityOutlinedIcon />
                    </Button>
                </ViewIconButton>
            

        ),
    },

];

const rows = bookings?.map((booking) => ({

    id: booking._id,
    bookingId: booking._id.slice(-8).toUpperCase(), // or full _id
    guest: booking.user?.userName,
    hotel: booking.hotel.name,
    totalPrice: booking.totalPrice,
    bookingStatus: booking.bookingStatus,
    paymentStatus: booking.paymentStatus,
    originalBooking: booking

}));

const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10
})

// search bar 
const [searchTerm, setSearchTerm] = useState("");
const filteredRows = rows.filter((row) => row.bookingId.toLowerCase().includes(searchTerm.toLowerCase()))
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


    return (
        <>
        <BookingWrapper>

            <PageTitle>
                Booking Management
            </PageTitle>

            <PageSubtitle>
                View and manage every hotel reservation made on Escape Beyond.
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

        </BookingWrapper>
       <BookingDetailsDialog open={openDialog} onClose={() => setOpenDialog(false)} booking={selectedBooking}/>
        </>
    );
}

export const BookingWrapper = styled(Box)`
    padding: 30px;
    background: #f8fafc;
    min-height: 100vh;
`;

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

export const ViewIconButton = styled(Box)`
    background: #e8f1ff;
    color: #1976d2;
    transition: 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;


    &:hover {
        transform: scale(1.08);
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