const express = require("express");
// const userRouter = require("./routes/userRoute");
// const blogRouter = require("./routes/blogRoute");
// const commentRouter = require("./routes/commentRoute");
const cors = require("cors");
const app = express();
const authRouter = require('./routes/auth.routes');
const destCardRoutes = require('./routes/destCard.routs')
const heroRouter = require('./routes/HomePageRouter/hero.router')
const introRouter = require('./routes/HomePageRouter/intro.router')
const blogRouter = require('./routes/blog.routes')
const contactRouter = require('./routes/HomePageRouter/contact.router')
const hotelRouter = require('./routes/HotelRouters/hotel.routes')
const bookingRouter = require('./routes/booking.rotes')
const paymentRouter = require('./routes/payment.routes')
const reviewRouter = require('./routes/review.routes')
const adminRouter = require('./routes/admin.routes')
const bookingReminder = require("./cron/bookingReminder");
const permissionRouter = require("./routes/permissions.routes")

app.use(cors({
  origin: '*',
  methods: ['GET', 'PUT', 'POST', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']  // Add 'Authorization' to allowed headers
}));

app.use(express.json());

// app.use("/api/v1/users", userRouter);
// app.use("/api/v1/blogs", blogRouter);
// app.use("/api/v1/comments", commentRouter);

app.use("/api/v1/auth",authRouter);
app.use("/uploads", express.static("uploads"));


app.use("/api/v1/destCard",destCardRoutes);
app.use("/api/v1",heroRouter);
app.use("/api/v1",introRouter);
app.use("/api/v1", blogRouter)
app.use("/api/v1",contactRouter);
app.use("/api/v1",hotelRouter);
app.use("/api/v1/booking", bookingRouter);
app.use("/api/v1/payment",paymentRouter)
app.use("/api/v1/review",reviewRouter)
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/permissions",permissionRouter)


module.exports = app;