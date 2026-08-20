import { useEffect, useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    Rating,
    TextField,
    Button,
} from "@mui/material";

import { updateReview } from "../../apis/apis";
import { useSnackbar } from "../Alerts/SnackbarContext";

export default function EditReviewDialog({
    open,
    handleClose,
    review,
    refreshReviews,
}) {
const{showSnackbar} = useSnackbar()
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    useEffect(() => {

        if (review) {
            setRating(review.rating);
            setComment(review.comment);
        }

    }, [review]);

    const handleUpdate = async () => {

        try {

            if (rating === 0) {
                showSnackbar("Please select a rating.");
                return;
            }

            if (!comment.trim()) {
                showSnackbar("Please write your review.");
                return;
            }

            await updateReview(review._id, {
                rating,
                comment,
            });

            showSnackbar("Review updated successfully.");

            refreshReviews();

            handleClose();

        } catch (error) {

            console.log(error);

            showSnackbar(
                error.response?.data?.message ||
                "Something went wrong."
            );

        }

    };

    return (

        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle
                sx={{
                    fontWeight: 700,
                    fontSize: "1.4rem",
                }}
            >
                Update Review
            </DialogTitle>

            <DialogContent>

                <Typography
                    sx={{
                        mt: 1,
                        mb: 1,
                        fontWeight: 600,
                    }}
                >
                    Your Rating
                </Typography>

                <Rating
                    value={rating}
                    onChange={(event, value) =>
                        setRating(value)
                    }
                />

                <TextField
                    label="Write your review"
                    fullWidth
                    multiline
                    rows={5}
                    sx={{ mt: 3 }}
                    value={comment}
                    onChange={(e) =>
                        setComment(e.target.value)
                    }
                />

            </DialogContent>

            <DialogActions
                sx={{
                    p: 2,
                }}
            >

                <Button
                    variant="outlined"
                    onClick={handleClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleUpdate}
                >
                    Update Review
                </Button>

            </DialogActions>

        </Dialog>

    );

}