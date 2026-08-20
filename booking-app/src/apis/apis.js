import axios from "axios";
//================ destcad api=========================
export const getCards = () => axios.get("http://localhost:5000/api/v1/destCard/");
//============blog api=================
export const getBlogs = () => axios.get("http://localhost:5000/api/v1/get-blog");
//==========herosection================
export const getHero = () => axios.get("http://localhost:5000/api/v1/homePage/get-hero")
//==========introsection=================
export const getIntro = () => axios.get("http://localhost:5000/api/v1/homePage/get-intro")
//=========================hotel List============
/*1. */
export const getHotels = () => axios.get("http://localhost:5000/api/v1/get-all-hotels")
/* 2. */
export const getHotelById = (id) => {
    return axios.get(`http://localhost:5000/api/v1/get-hotel/${id}`)
} 



//============== Booking apis ===========

export const getMyBookings = async() => {
    const token = localStorage.getItem("token");
    console.log("Token from localStorage:", token);
    console.log("Authorization:", `Bearer ${token}`);
    const response = await axios.get(
        "http://localhost:5000/api/v1/booking/my-bookings",
        {
            headers : {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data;
}

export const getBookingById = async (id) => {
    const token = localStorage.getItem("token");
    const response =  await axios.get(
        `http://localhost:5000/api/v1/booking/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data ;
}

export const cancellBooking = async (id) => {
    const token = localStorage.getItem("token");
    console.log("Cancel Token:", token);
    const response = await axios.patch(
        `http://localhost:5000/api/v1/booking/cancel/${id}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data
}

// ===============razor pay=============
export const createOrder = async (hotelId, checkIn, checkOut, guests) => {
    const token = localStorage.getItem("token")
    const response = await axios.post(
        "http://localhost:5000/api/v1/payment/create-order",
        {hotelId, checkIn, checkOut, guests},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data;
}

export const verifyPayment = async (paymentData) => {
    const token = localStorage.getItem("token")
    const response = await axios.post(
        "http://localhost:5000/api/v1/payment/verify-payment",
        paymentData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data
}

// ========== invoice ===============
export const getInvoice = async (bookingId) => {
    const token = localStorage.getItem("token");
    const response = await axios.get(
        `http://localhost:5000/api/v1/booking/invoice/${bookingId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data
}

//===============send mail================
export const sendMail = async (formData) => {
    const token = localStorage.getItem("token");
    const response = await axios.post(
        "http://localhost:5000/api/v1/payment/send-invoice-email",
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            }
        }
    )
    return response.data
}
// review apis
/* 1. create  */
export const createReview = async (reviewData) => {
    const token = localStorage.getItem("token");
    const response = await axios.post(
        "http://localhost:5000/api/v1/review/create-review",
        reviewData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    )
    return response.data
}
/* 2. get reviews */
export const getHotelReviews = async (hotelId) => {
    const response = await axios.get(
        `http://localhost:5000/api/v1/review/hotel/${hotelId}`
    );

    return response.data;
}
/* 3. Update review */
export const updateReview = async (reviewId, reviewData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(
        `http://localhost:5000/api/v1/review/update-review/${reviewId}`,
        reviewData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};
/* delete review */
export const deleteReview = async (reviewId) => {

    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `http://localhost:5000/api/v1/review/delete-review/${reviewId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};