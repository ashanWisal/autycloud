// pages/api/contact.js
import nodemailer from "nodemailer";
import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    const {
      fullname,
      email,
      companyname,
      phone,
      dev_message,
      website,
      Mobile_App,
      Digital_Product,
      Software_Development,
      Ecommerce_Development,
      Blockchain_Development,
      Game_Development,
      Salesforce_Development,
      Ai_Development,
      Iot_Development,
      Devops_Development,
      fileName,
    } = req.body;

    const services: any = {
      Website: website,
      "Mobile App": Mobile_App,
      "Digital Product": Digital_Product,
      "Software Development": Software_Development,
      "Ecommerce Development": Ecommerce_Development,
      "Blockchain Development": Blockchain_Development,
      "Game Development": Game_Development,
      "Salesforce Development": Salesforce_Development,
      "Ai Development": Ai_Development,
      "Iot Development": Iot_Development,
      "Devops Development": Devops_Development,
    };
    const checkedServices = Object.keys(services).filter((key: any) =>
      Boolean(services[key])
    );

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "muhammad.ukkasha@codeupscale.com",
        pass: "ftxzaipuldkjppnj",
      },
    });

    try {
      // console.log("ok is",fs.createReadStream('./public/vercel.svg'));
      const { fileName } = req.body;

      await transporter.sendMail({
        from: email,
        to: "adnan@codeupscale.com",
        subject: `New Contact Form Submission from ${fullname} `,
        text: `Full Name: ${fullname}\nEmail: ${email}\n${
          companyname ? `Company Name: ${companyname}` : ""
        }\nPhone: ${phone}\nMessage: ${dev_message}\n\nSERVICES : \n ${checkedServices.map(
          (item) => item + "   "
        )}`,
        attachments: fileName && [
          {
            filename: fileName,
            // content:fs.createReadStream(`${__filename}./public/vercel.svg`)
            path: `./public/uploaded_images/${fileName}`,
          },
        ],
      });

      res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ message: "Error sending email" });
    }
  } else {
    res.status(405).end();
  }
};
export default handler;
