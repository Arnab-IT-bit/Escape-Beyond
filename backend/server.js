

// const dns = require("dns");

// dns.setServers(["8.8.8.8", "8.8.4.4"]);
// const dotenv = require("dotenv");
// dotenv.config({ path: "./config.env" });



// const mongoose = require("mongoose");
// const app = require("./app");
// const bookingReminder = require("./cron/bookingReminder");

// const port =  5000;
// const DB = process.env.MONGO_URI;

// console.log("DB URI:", DB); // should now show clean URI

// mongoose
//   .connect(DB)
//   .then(() => {
//     console.log("DB connection Successful!!")
//     bookingReminder();
//     console.log("Booking Reminder Cron Started")
//   })
//   .catch((err) => console.error("DB connection failed:", err.message));

//   const listEndpoints = require("express-list-endpoints");

// console.log(listEndpoints(app));
// app.listen(port, () => {
//   console.log(`App is running at ${port}...`);
// });
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" });

const mongoose = require("mongoose");
const app = require("./app");
const bookingReminder = require("./cron/bookingReminder");
const listEndpoints = require("express-list-endpoints");

const port = process.env.PORT || 5000;
const DB = process.env.MONGO_URI;


mongoose
  .connect(DB)
  .then(() => {
    console.log("DB connection Successful!!");

    bookingReminder();

    console.log("Booking Reminder Cron Started");
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
  });

console.log(listEndpoints(app));

app.listen(port, "0.0.0.0", () => {
  console.log(`App is running at ${port}...`);
});