import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    Button,
    Box,
    Rating,
    Divider
} from "@mui/material";
import { styled } from "@mui/material/styles";

const DeleteReview = ({open , onClose, handleDelete, selectedReview}) => {
    return (
                <StyledDialog
                    open={open}
                    onClose={onClose}
                    maxWidth="sm"
                    fullWidth
                >
                    <StyledTitle>
                        Are You sure to Delete this review?
                    </StyledTitle>
        
                    <DialogActions
                        sx={{
                            justifyContent: "center",
                            pb: 2,
                        }}
                    >
                        <CloseButton
                            variant="outlined"
                            onClick={onClose}
                        >
                            Close
                        </CloseButton>
                        <DeleteButton 
                            variant = "outlined"
                            onClick = {handleDelete}
                        >
                            Delete
                        </DeleteButton>
                    </DialogActions>
        
                </StyledDialog>
    )
}

export default DeleteReview;
const StyledDialog = styled(Dialog)({
    "& .MuiPaper-root": {
        borderRadius: 16,
        padding: 8,
    },
});

const StyledTitle = styled(DialogTitle)({
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: 30,
    fontWeight: 700,
    textAlign: "center",
    color: "#14213d",
});
const CloseButton = styled(Button)({
    fontFamily: '"Kumbh Sans", sans-serif',
    textTransform: "none",
    borderRadius: 10,
    padding: "8px 24px",
});
const DeleteButton = styled(Button)({
    fontFamily: '"Kumbh Sans", sans-serif',
    textTransform: "none",
    borderRadius: 10,
    padding: "8px 24px",
})