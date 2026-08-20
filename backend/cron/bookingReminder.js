const cron = require("node-cron");
const Booking = require("../models/booking.models");
const sendMail = require('../utils/sendmail')
const reminderTemplate = require('../emails/reminderTemplate')
const bookingReminder = () => {

    cron.schedule("0 9 * * *", async () => {

        try {

            console.log("Running Booking Reminder Cron...");

            const tomorrow = new Date();

            tomorrow.setDate(tomorrow.getDate() + 1);

            const startOfTomorrow = new Date(tomorrow);
            startOfTomorrow.setHours(0, 0, 0, 0);

            const endOfTomorrow = new Date(tomorrow);
            endOfTomorrow.setHours(23, 59, 59, 999);

            const bookings = await Booking.find({

                checkIn: {
                    $gte: startOfTomorrow,
                    $lte: endOfTomorrow
                },

                bookingStatus: "Confirmed",

                reminderSent: false

            })
            .populate("user", "userName email")
            .populate("hotel", "name");

            console.log(`Found ${bookings.length} booking(s)`);

            for (const booking of bookings) {

                console.log("Sending email to:", booking.user.email);

                const html = reminderTemplate({
                    userName: booking.user.userName,
                    hotelName: booking.hotel.name,
                    checkIn: booking.checkIn.toLocaleDateString(),
                    checkOut: booking.checkOut.toLocaleDateString(),
                    guests: booking.guests,
                });

                await sendMail({
                    to: booking.user.email,
                    subject: "Reminder: Your Stay Starts Tomorrow!",
                    html,
                });

                booking.reminderSent = true;
                await booking.save();

                console.log(`Reminder sent to ${booking.user.email}`);
            }

        } catch (error) {

            console.log(error);

        }

    });

};

module.exports = bookingReminder;