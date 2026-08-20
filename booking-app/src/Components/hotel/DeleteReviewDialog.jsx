import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
} from "@mui/material";

export default function DeleteReviewDialog({
    open,
    handleClose,
    handleDelete,
}) {
    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="xs"
            fullWidth
        >
            <DialogTitle>
                Delete Review
            </DialogTitle>

            <DialogContent>
                <Typography>
                    Are you sure you want to delete this review?
                </Typography>
            </DialogContent>

            <DialogActions>

                <Button
                    onClick={handleClose}
                    variant="outlined"
                >
                    Cancel
                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={handleDelete}
                >
                    Delete
                </Button>

            </DialogActions>
        </Dialog>
    );
}