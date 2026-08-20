import { styled } from "@mui/material";
import Chip from "@mui/material/Chip";

export default function BookingStatusChip({ status }) {

    let color = "default";

    switch (status) {
        case "Confirmed":
            color = "success";
            break;

        case "Pending":
            color = "warning";
            break;

        case "Cancelled":
            color = "error";
            break;

        default:
            color = "default";
    }

    return (
        <Chip
            label={status}
            color={color}
            size="small"
        />
    );
}
export const StatusChip = styled(Chip)(({ status }) => ({

    fontFamily:"Kumbh Sans, sans-serif",

    fontWeight:700,

    borderRadius:"8px",

    ...(status==="Confirmed" && {

        background:"#dcfce7",

        color:"#166534",

    }),

    ...(status==="Pending" && {

        background:"#fef3c7",

        color:"#92400e",

    }),

    ...(status==="Cancelled" && {

        background:"#fee2e2",

        color:"#991b1b",

    }),

}));