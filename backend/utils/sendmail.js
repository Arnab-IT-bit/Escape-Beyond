const nodemailer = require("nodemailer")
const sendMail = async ({to, subject, html, attachments = []}) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth:{
                user: process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS,
            }
        })

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
            attachments,
        }
        const info = await transporter.sendMail(mailOptions)
        console.log("Mail sent: ", info.response)
    } catch (error) {
        console.log("Email Error: ", error.message)
        throw error
    }
}
module.exports = sendMail