require('dotenv').config();

const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

async function testEmail() {
    try {
        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM,
            to: 'arjun@yopmail.com',
            subject: 'VeriBiz Email Service Test',
            html: '<h1>Email service is working!</h1><p>This is a test email from VeriBiz.</p>'
        });

        if (error) {
            console.error('Email failed:', error);
            return;
        }

        console.log('Email sent successfully:', data);
    } catch (error) {
        console.error('Unexpected error:', error);
    }
}

testEmail();