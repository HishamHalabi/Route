import nodemailer from "nodemailer"

// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "hishamhalabyshehata@gmail.com",
    pass: "mblf czho zxtk glxl",
  },
});

// Send an email using async/await
export async function SendEMail(to ,   subject , html){
  const info = await transporter.sendMail({
    from: '"SarahApp" <hishamhalabyshehata@gmail.com>',
    to,
    subject  , 
    html
  });
}

 