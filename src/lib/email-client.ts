import { Resend } from "resend";
import { APP_CONSTANTS } from "@/configs/constants";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = ({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) =>
  resend.emails.send({
    from: APP_CONSTANTS.EMAIL_FROM,
    to,
    subject,
    html,
  });

export { sendEmail };
