import styled from '@emotion/styled';
import { Avatar, Box, Button, Rating, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import BlueButton from '../BlueButton/BlueButton';
import { deleteReview, getHotelReviews } from '../../apis/apis';
import DeleteReviewDialog from './DeleteReviewDialog';
import EditReviewDialog from './EditReviewDialog';

export default function ReviewSection({hotel}) {
  const [reviews, setReviews] = useState([]);
  const fetchReviews = async () => {
    try {
      const response = await getHotelReviews(hotel?._id)
      setReviews(response.reviews)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if(hotel?._id){
      fetchReviews()
    }
  }, [hotel])


  // edit and delete hotel functionality

  // get logged in user
  const user = JSON.parse(localStorage.getItem("user"));

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const handleDeleted = async (reviewId) => {
    try {
      await deleteReview(reviewId)
      fetchReviews()
      setOpenDeleteDialog(false)
    } catch (error) {
      console.log(error)
    }
  }

  const [openEditDialog, setOpenEditDialog] = useState(false)
  const [selectedReview, setSelectedReview] = useState(null)
  return (
    <ReviewWrapper>
      <h2 className="section-title">
        Guest Reviews
      </h2>

      {
        reviews.length == 0 ? (
          <Typography sx={{ mt: 3 }}>
                No reviews yet.
          </Typography>
        ):(
           reviews.map((review) => (

                <div
                    className="review-card"
                    key={review?._id}
                >

                    <div className="review-header">

                        <Avatar>
                            {review.user.userName[0].toUpperCase()}
                        </Avatar>

                        <div>

                            <p className="review-user">
                                {review.user.userName}
                            </p>

                            <Typography className="review-date">
                                {new Date(review.createdAt).toLocaleDateString()}
                            </Typography>

                        </div>

                    </div>

                    <Rating
                        value={review.rating}
                        readOnly
                    />

                    <p className="review-text">
                        {review.comment}
                    </p>

                    {
                      review.user._id == user.id && (
                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                marginTop: "15px",
                            }}
                        >

                            <Button
                                variant="outlined"
                                size="small"
                              onClick={() => {
                                setSelectedReview(review)
                                setOpenEditDialog(true)
                              }}
                            >
                                Edit
                            </Button>
                            <EditReviewDialog open={openEditDialog} handleClose={() => {setOpenEditDialog(false);setSelectedReview(null)}} review={selectedReview} refreshReviews={fetchReviews} />

                            <Button
                                variant="outlined"
                                color="error"
                                size="small"
                                onClick={()=> setOpenDeleteDialog(true)}
                            >
                                Delete
                            </Button>
                            <DeleteReviewDialog open={openDeleteDialog} handleClose={() => setOpenDeleteDialog(false)} handleDelete={() => handleDeleted(review._id)}/>

                        </div>
                      )
                    }
                </div>
                
            ))
        )
      }
          <div className="view-review">

            <Button variant="contained">
                View All Reviews
            </Button>

          </div>
    </ReviewWrapper>

  )
}

const ReviewWrapper = styled(Box)`
  margin-top: 30px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 20px;

  .section-title {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 24px;
    color: #1f2937;
    font-family: "Cormorant Garamond", serif;
  }

  .review-card {
    padding: 18px 0;
    border-bottom: 1px solid #edf2f7;
  }

  .review-card:last-child {
    border-bottom: none;
  }

  .review-header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
  }

  .review-user {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
  }

  .review-date {
    font-size: 0.85rem;
    color: #6b7280;
  }

  .review-text {
    margin-top: 12px;
    font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 400;
font-size: 15px;
line-height: 25px;

color: #565555;
  }
  .view-review{
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top:20px;
  }
`;