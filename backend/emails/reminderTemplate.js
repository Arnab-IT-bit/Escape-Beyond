const reminderTemplate = ({
    userName,
    hotelName,
    checkIn,
    checkOut,
    guests
}) => {

    return `
    <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; border:1px solid #e5e5e5; border-radius:8px; overflow:hidden;">

        <div style="background:#14213d; color:white; padding:20px; text-align:center;">
            <h1>StayNest</h1>
            <p>Your stay starts tomorrow!</p>
        </div>

        <div style="padding:30px;">

            <h2>Hello ${userName},</h2>

            <p>
                This is a friendly reminder that your hotel booking starts
                <strong>tomorrow.</strong>
            </p>

            <table style="width:100%; border-collapse:collapse; margin-top:20px;">
                <tr>
                    <td><strong>Hotel</strong></td>
                    <td>${hotelName}</td>
                </tr>

                <tr>
                    <td><strong>Check-In</strong></td>
                    <td>${checkIn}</td>
                </tr>

                <tr>
                    <td><strong>Check-Out</strong></td>
                    <td>${checkOut}</td>
                </tr>

                <tr>
                    <td><strong>Guests</strong></td>
                    <td>${guests}</td>
                </tr>
            </table>

            <br>

            <p>
                We hope you have a wonderful stay.
            </p>

            <p>
                Safe Travels ❤️
            </p>

            <br>

            <strong>StayNest Team</strong>

        </div>

    </div>
    `;
};
module.exports = reminderTemplate;