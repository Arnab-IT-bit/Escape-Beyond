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

const Row = styled(Box)({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
});

const Label = styled(Typography)({
    fontFamily: '"Kumbh Sans", sans-serif',
    fontWeight: 700,
    color: "#374151",
});

const Value = styled(Typography)({
    fontFamily: '"Kumbh Sans", sans-serif',
    color: "#4b5563",
});

const HighlightBox = styled(Box)({
    background: "#fff8db",
    border: "1px solid #facc15",
    color: "#92400e",
    borderRadius: 8,
    padding: "6px 14px",
    fontWeight: 700,
    fontFamily: '"Kumbh Sans", sans-serif',
    fontSize: 14,
});

const CommentBox = styled(Box)({
    marginTop: 10,
    padding: 15,
    background: "#f9fafb",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    fontFamily: '"Kumbh Sans", sans-serif',
    color: "#374151",
    lineHeight: 1.7,
});

const CloseButton = styled(Button)({
    fontFamily: '"Kumbh Sans", sans-serif',
    textTransform: "none",
    borderRadius: 10,
    padding: "8px 24px",
});

export default function ViewReviewDialog({
    open,
    handleClose,
    selectedReview,
}) {
    if (!selectedReview) return null;

    return (
        <StyledDialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
        >
            <StyledTitle>
                Review Details
            </StyledTitle>

            <DialogContent>

                <Row>
                    <Label>Review ID</Label>

                    <HighlightBox>
                        {selectedReview._id}
                    </HighlightBox>
                </Row>

                <Divider sx={{ mb: 2 }} />

                <Row>
                    <Label>Name</Label>

                    <Value>
                        {selectedReview.user.userName}
                    </Value>
                </Row>

                <Row>
                    <Label>Email</Label>

                    <Value>
                        {selectedReview.user.email}
                    </Value>
                </Row>

                <Divider sx={{ my: 2 }} />

                <Row>
                    <Label>Hotel</Label>

                    <Value>
                        {selectedReview.hotel.name}
                    </Value>
                </Row>

                <Divider sx={{ my: 2 }} />

                <Row>
                    <Label>Rating</Label>

                    <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                    >
                        <Rating
                            value={selectedReview.rating}
                            readOnly
                        />

                        <Typography
                            fontFamily='"Kumbh Sans", sans-serif'
                        >
                            {selectedReview.rating}/5
                        </Typography>
                    </Box>
                </Row>

                <Divider sx={{ my: 2 }} />

                <Box>
                    <Label>
                        Comment
                    </Label>

                    <CommentBox>
                        {selectedReview.comment}
                    </CommentBox>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Row>
                    <Label>Created</Label>

                    <Value>
                        {new Date(
                            selectedReview.createdAt
                        ).toLocaleDateString()}
                    </Value>
                </Row>

            </DialogContent>

            <DialogActions
                sx={{
                    justifyContent: "center",
                    pb: 2,
                }}
            >
                <CloseButton
                    variant="outlined"
                    onClick={handleClose}
                >
                    Close
                </CloseButton>
            </DialogActions>

        </StyledDialog>
    );
}