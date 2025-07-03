import { Resend } from "resend";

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
    from: "Familya <auth@mail.lorongwaktu.xyz>",
    to,
    subject,
    html,
  });

export { sendEmail };
