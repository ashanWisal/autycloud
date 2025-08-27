"use client";
import React, { useState, useEffect } from "react";
import { CallIcon, MailIcon } from "../../../../svg";
import Link from "next/link";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  companyName?: string;
  agreeToPrivacy: boolean;
}

const ContactUsForm = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    companyName: "",
    agreeToPrivacy: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  // Auto-dismiss success message after 3.5 seconds
  useEffect(() => {
    if (submitStatus.type === "success") {
      const timer = setTimeout(() => {
        setSubmitStatus({ type: null, message: "" });
      }, 3500); // 3.5 seconds

      return () => clearTimeout(timer);
    }
  }, [submitStatus.type]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreeToPrivacy) {
      setSubmitStatus({
        type: "error",
        message: "Please agree to the Privacy Policy to continue.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Thank you! Your message has been sent successfully.",
        });
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
          companyName: "",
          agreeToPrivacy: false,
        });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <div className="hidden lg:block">
        <div className="shadow-lg bg-white/50 m-6 sm:m-12 md:m-16 lg:m-24 pb-4 rounded-[24px]">
          <div className="w-full p-6 mt-8 flex flex-col sm:flex-row justify-evenly gap-6 sm:gap-12">
            <div className="w-full sm:w-[45%] p-4 flex items-start gap-4">
              <MailIcon />
              <div>
                <h1 className="text-lg font-semibold">Email</h1>
                <p className="text-gray-700">
                  Contact us by email, and we will respond shortly
                </p>
                <p className="text-blue-500 font-medium">info@autycloud.com</p>
              </div>
            </div>

            <div className="w-full sm:w-[45%] p-4 flex items-start gap-4">
              <CallIcon />
              <div>
                <h1 className="text-lg font-semibold">Call Us</h1>
                <p className="text-gray-700">
                  Call us on weekdays from 9 AM to 5 PM
                </p>
                <p className="text-blue-500 font-medium">+971 56 559 6329‬</p>
              </div>
            </div>
          </div>
          {/* bg-pink-50 */}
          <div className="m-8 p-6 mt-4 rounded-[24px] ">
            <h1 className="text-xl font-bold mb-4">Write us a message</h1>

            {submitStatus.type && (
              <div
                className={`mb-4 p-4 rounded-md ${
                  submitStatus.type === "success"
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-red-100 text-red-700 border border-red-300"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-700 mb-1">First Name *</p>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter your first name"
                    className="border border-gray-400 p-2 w-full rounded-md focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <p className="text-gray-700 mb-1">Last Name *</p>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter your last name"
                    className="border border-gray-400 p-2 w-full rounded-md focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <p className="text-gray-700 mb-1">Email *</p>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className="border border-gray-400 p-2 w-full rounded-md focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <p className="text-gray-700 mb-1">Phone Number</p>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="border border-gray-400 p-2 w-full rounded-md focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <p className="text-gray-700 mb-1">Company Name</p>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter your company name (optional)"
                    className="border border-gray-400 p-2 w-full rounded-md focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <p className="text-gray-700 mb-1">Message *</p>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message here"
                  className="border border-gray-400 p-2 w-full rounded-md h-24 resize-none focus:border-blue-500 focus:outline-none"
                  required
                ></textarea>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <input
                  type="checkbox"
                  id="privacy"
                  name="agreeToPrivacy"
                  checked={formData.agreeToPrivacy}
                  onChange={handleInputChange}
                  className="w-4 h-4"
                  required
                />
                <label htmlFor="privacy" className="text-gray-700">
                  I agree to the{" "}
                  <Link 
                    href="/privacy-policy" 
                    className="text-blue-500 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  *
                </label>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full sm:w-[155px] rounded-md text-white p-2 transition duration-200 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#5236FF] hover:bg-[#3f28cc]"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Code 2: Visible on Smaller Screens */}
      <div className="block lg:hidden">
        <div className="max-w-4xl mx-auto p-6 sm:p-10 md:p-16 lg:p-20 bg-white shadow-lg rounded-2xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-12">
            <div className="flex items-start gap-4 p-4 bg-gray-100 rounded-lg w-full sm:w-1/2">
              <MailIcon />
              <div>
                <h1 className="text-lg font-semibold">Email</h1>
                <p className="text-gray-600">
                  Contact us by email, and we will respond shortly.
                </p>
                <p className="text-blue-600 font-medium">contact@company.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-100 rounded-lg w-full sm:w-1/2">
              <CallIcon />
              <div>
                <h1 className="text-lg font-semibold">Call Us</h1>
                <p className="text-gray-600">
                  Call us on weekdays from 9 AM to 5 PM.
                </p>
                <p className="text-green-600 font-medium">+971 56 559 6329</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gray-50 p-6 sm:p-8 rounded-lg">
            <h1 className="text-2xl font-bold mb-4">Write Us a Message</h1>

            {submitStatus.type && (
              <div
                className={`mb-4 p-4 rounded-md ${
                  submitStatus.type === "success"
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-red-100 text-red-700 border border-red-300"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-700 font-medium">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter your first name"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter your last name"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="text-gray-700 font-medium">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter your company name (optional)"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-gray-700 font-medium">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message here"
                  className="border border-gray-300 p-3 w-full rounded-lg h-28 resize-none focus:border-blue-500 focus:ring focus:ring-blue-300"
                  required
                ></textarea>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <input
                  type="checkbox"
                  id="privacy-mobile"
                  name="agreeToPrivacy"
                  checked={formData.agreeToPrivacy}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-500 focus:ring-blue-300"
                  required
                />
                <label htmlFor="privacy-mobile" className="text-gray-700">
                  I agree to the{" "}
                  <Link 
                    href="/privacy-policy" 
                    className="text-blue-500 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  *
                </label>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full sm:w-[155px] rounded-lg text-white py-3 transition duration-200 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUsForm;
