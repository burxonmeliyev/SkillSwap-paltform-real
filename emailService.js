const nodemailer = require('nodemailer');

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send welcome email
async function sendWelcomeEmail(email, name) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to SkillSwap!',
      html: `
        <h1>Welcome to SkillSwap, ${name}!</h1>
        <p>We're excited to have you join our community of skill sharers.</p>
        <p>Start exploring skills or share your own expertise today!</p>
        <a href="${process.env.FRONTEND_URL}">Visit SkillSwap</a>
      `
    });
    console.log('Welcome email sent to', email);
  } catch (error) {
    console.error('Email send error:', error);
  }
}

// Send enrollment confirmation
async function sendEnrollmentEmail(email, skillTitle) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `You're enrolled in ${skillTitle}!`,
      html: `
        <h1>Enrollment Confirmed!</h1>
        <p>You've successfully enrolled in <strong>${skillTitle}</strong>.</p>
        <p>Check your dashboard to start learning!</p>
        <a href="${process.env.FRONTEND_URL}/my-courses">Go to Dashboard</a>
      `
    });
    console.log('Enrollment email sent to', email);
  } catch (error) {
    console.error('Email send error:', error);
  }
}

// Send skill posted confirmation
async function sendSkillPostedEmail(email, skillTitle) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Your skill "${skillTitle}" is now live!`,
      html: `
        <h1>Skill Posted Successfully!</h1>
        <p>Your skill <strong>${skillTitle}</strong> is now available on SkillSwap.</p>
        <p>Students can now enroll and start learning from you!</p>
        <a href="${process.env.FRONTEND_URL}/my-skills">View Your Skills</a>
      `
    });
    console.log('Skill posted email sent to', email);
  } catch (error) {
    console.error('Email send error:', error);
  }
}

// Send review notification
async function sendReviewNotificationEmail(email, skillTitle, rating) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `New review for your skill "${skillTitle}"`,
      html: `
        <h1>New Review Received!</h1>
        <p>Your skill <strong>${skillTitle}</strong> received a new ${rating}-star review.</p>
        <a href="${process.env.FRONTEND_URL}/my-skills">View Reviews</a>
      `
    });
    console.log('Review notification email sent to', email);
  } catch (error) {
    console.error('Email send error:', error);
  }
}

module.exports = {
  sendWelcomeEmail,
  sendEnrollmentEmail,
  sendSkillPostedEmail,
  sendReviewNotificationEmail
};
