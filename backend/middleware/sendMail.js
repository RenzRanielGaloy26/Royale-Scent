import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    service: process.env.SMTP_SERVICE,
    port: process.env.SMTP_PORT,
    auth: {
        user:process.env.SMTP_MAIL,
        pass:process.env.SMTP_PASSWORD
    }
})

export default transport;