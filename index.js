import { EMAIL } from './src/config.js';
import { createTransporter } from './src/transporter.js';
import { getEmailTemplate } from './src/emailTemplate.js';
import { getAttachment } from './src/attachments.js';
import { getMailInput } from './src/cli/index.js';

const transporter = createTransporter();
const { subject, emails } = await getMailInput();
const attachment = getAttachment();


transporter.sendMail({
    from: EMAIL,
    to: emails,
    subject: subject,
    html: getEmailTemplate(subject, attachment.filename),
    attachments: [
        attachment
    ]
}).then(info => {
    console.log("Email sent: " + info.response);
}).catch(err => {
    console.error("Error sending email: " + err);
}).finally(() => {
    transporter.close();
});