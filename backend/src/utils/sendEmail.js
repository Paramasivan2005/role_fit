import { Resend } from "resend"
import { RESEND_API } from "../config/env"


const resend = new Resend(RESEND_API);


export const sendEmail = async ({ to, subject, html }) => {
  const { data, error } = await resend.emails.send({
    from: "RoleFit <onboarding@resend.dev>",
    to,
    subject,
    html,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

