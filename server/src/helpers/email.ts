import { EMAIL_PROVIDER_WHITELIST } from "@/configs/auth";
import { sendEmail } from "@/lib/email-client";
import { translateManually } from "@/utils/language";
import { sign } from "hono/jwt";

export const sendInvitationEmail = async ({
  email,
  familyMemberId,
  familyName,
  familyId,
  lang,
  exp,
}: {
  email: string;
  familyMemberId: string;
  familyName: string;
  familyId: string;
  lang: "id" | "en";
  exp: number;
}) => {
  const secret = process.env.JWT_SECRET || "xvrtK_98!@#$%^";
  const token = await sign(
    {
      email,
      familyMemberId,
      familyId,
      exp,
    },
    secret
  );

  const url = `${process.env.CLIENT_BASE_URL}/auth/register?token=${token}`;
  const rejectUrl = `${process.env.CLIENT_BASE_URL}/auth/register?token=${token}&action=reject`;

  await sendEmail({
    to: email,
    subject: `Invitation to join ${familyName} Family`,
    html: translateManually({
      lang,
      en: `Click the link to login into your account: ${url}. This link will expire in 48 hours. Click here to reject: ${rejectUrl}`,
      id: `Klik link ini untuk masuk ke Familya: ${url}. Link ini akan expired dalam 48 jam. Klik link ini untuk menolak: ${rejectUrl}`,
    }),
  });
};

export const checkEmailProvider = (email: string) => {
  const emailProvider = email.split("@")[1];

  return {
    allowed: EMAIL_PROVIDER_WHITELIST.includes(
      emailProvider as (typeof EMAIL_PROVIDER_WHITELIST)[number]
    ),
    provider: emailProvider,
  };
};
