import styled from '@emotion/styled';
import { Box, Button, Rating, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { createReview, updateReview } from '../../apis/apis';
import { useSnackbar } from '../Alerts/SnackbarContext';

export default function ReviewForm({bookingId}) {
  const {showSnackbar} = useSnackbar()
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("")
    const handleratingChange = (event, value) => {
         
        setRating(value);
    }

    
    const handleSubmit = async () => {
      try {
       
         await createReview({bookingId, rating, comment});
       
        setRating(0);
        setComment("");
        

        showSnackbar("Review added successfully");

      } catch (error) {
        console.log(error)
        setRating(0);
        setComment("");
        showSnackbar("Cant submit your review now!!", "error")
      }
    }
  return (
    <ReviewFormWrapper>
      <h2 className="title">
        Write a Review
      </h2>

      <div className="rating-box">
        <Typography sx={{ mb: 1 }}>
          Your Rating
        </Typography>

        <Rating
          value={rating}
          onChange={handleratingChange}
        />
      </div>

      <TextField
        className="review-input"
        fullWidth
        multiline
        rows={5}
        label="Write your review"
        value={comment}
        onChange={(e) => {setComment(e.target.value)}}
      />

      <Button
        variant="contained"
        className="submit-btn"
        onClick={handleSubmit}
      >
        Submit Review
      </Button>
      
    </ReviewFormWrapper>
  )
}
const ReviewFormWrapper = styled(Box)`
  margin-top: 30px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 20px;

  .title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 24px;
    font-family: "Cormorant Garamond", serif;
  }

  .rating-box {
    margin-bottom: 20px;
  }

  .review-input {
    margin-bottom: 20px;
  }

  .submit-btn {
    text-transform: none;
    border-radius: 12px;
    padding: 12px 24px;
    font-weight: 600;
  }
`;
