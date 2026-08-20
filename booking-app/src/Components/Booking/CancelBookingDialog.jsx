import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography
} from "@mui/material";

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { useState } from "react";

const CancelBookingDialog = ({open, close, handleCancelBooking}) => {
    return(
        <Dialog
            open={open}
            onClose={close}
            maxWidth="xs"
            fullWidth
        >

            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "#dc2626",
                    fontWeight: 700
                }}
            >
                <WarningAmberRoundedIcon color="error" />

                Cancel Booking

            </DialogTitle>

            <DialogContent>

                <Typography mt={1}>
                    Are you sure you want to cancel this booking?
                </Typography>

                <Typography
                    mt={2}
                    color="text.secondary"
                    fontSize={14}
                >
                    This action cannot be undone.
                </Typography>

            </DialogContent>

            <DialogActions sx={{ p: 2 }}>

                <Button
                    variant="outlined"
                    onClick={close}
                >
                    No
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={handleCancelBooking}
                >
                    Yes, Cancel
                </Button>

            </DialogActions>

        </Dialog>
    )

}

export default CancelBookingDialog
