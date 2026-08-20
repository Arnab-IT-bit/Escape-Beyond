import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

//================ destcard api =========================
export const getCards = () =>
    axios.get(`${API_URL}/api/v1/destCard/`);

//================ blog api =================
export const getBlogs = () =>
    axios.get(`${API_URL}/api/v1/get-blog`);

//================ hero section =================
export const getHero = () =>
    axios.get(`${API_URL}/api/v1/homePage/get-hero`);

//================ intro section =================
export const getIntro = () =>
    axios.get(`${API_URL}/api/v1/homePage/get-intro`);

//================ hotel list =================
export const getHotels = () =>
    axios.get(`${API_URL}/api/v1/get-all-hotels`);

export const getHotelById = (id) => {
    return axios.get(`${API_URL}/api/v1/get-hotel/${id}`);
};

//================ booking APIs =================
export const getMyBookings = async () => {
    const token = localStorage.getItem("token");

    console.log("Token from localStorage:", token);
    console.log("Authorization:", `Bearer ${token}`);

    const response = await axios.get(
        `${API_URL}/api/v1/booking/my-bookings`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const getBookingById = async (id) => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/api/v1/booking/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const cancellBooking = async (id) => {
    const token = localStorage.getItem("token");

    console.log("Cancel Token:", token);

    const response = await axios.patch(
        `${API_URL}/api/v1/booking/cancel/${id}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

//================ Razorpay =================
export const createOrder = async (
    hotelId,
    checkIn,
    checkOut,
    guests
) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/api/v1/payment/create-order`,
        { hotelId, checkIn, checkOut, guests },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const verifyPayment = async (paymentData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/api/v1/payment/verify-payment`,
        paymentData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

//================ invoice =================
export const getInvoice = async (bookingId) => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/api/v1/booking/invoice/${bookingId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

//================ send mail =================
export const sendMail = async (formData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/api/v1/payment/send-invoice-email`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};

//================ review APIs =================

// Create review
export const createReview = async (reviewData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/api/v1/review/create-review`,
        reviewData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// Get reviews
export const getHotelReviews = async (hotelId) => {
    const response = await axios.get(
        `${API_URL}/api/v1/review/hotel/${hotelId}`
    );

    return response.data;
};

// Update review
export const updateReview = async (reviewId, reviewData) => {
    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/api/v1/review/update-review/${reviewId}`,
        reviewData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// Delete review
export const deleteReview = async (reviewId) => {
    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `${API_URL}/api/v1/review/delete-review/${reviewId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};