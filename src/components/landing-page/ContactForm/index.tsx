import React from "react";
import { CallIcon, MailIcon } from "../../../../svg";

const ContactUsForm = () => {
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-700 mb-1">First Name</p>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="border border-red-400 p-2 w-full rounded-md"
                />
              </div>

              <div>
                <p className="text-gray-700 mb-1">Last Name</p>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="border border-red-400 p-2 w-full rounded-md"
                />
              </div>

              <div>
                <p className="text-gray-700 mb-1">Email</p>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="border border-red-400 p-2 w-full rounded-md"
                />
              </div>

              <div>
                <p className="text-gray-700 mb-1">Phone Number</p>
                <input
                  type="text"
                  placeholder="+62"
                  className="border border-red-400 p-2 w-full rounded-md"
                />
              </div>
            </div>

            <div className="mt-4">
              <p className="text-gray-700 mb-1">Message</p>
              <textarea
                placeholder="Write your message here"
                className="border border-red-400 p-2 w-full rounded-md h-24 resize-none"
              ></textarea>
            </div>

            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" id="privacy" className="w-4 h-4" />
              <label htmlFor="privacy" className="text-gray-700">
                I agree to the{" "}
                <span className="text-blue-500 underline">Privacy Policy</span>
              </label>
            </div>

            <div className="flex justify-end mt-4">
              <button
                type="submit"
                className="bg-[#5236FF] w-full sm:w-[155px] rounded-md text-white p-2 hover:bg-[#3f28cc] transition duration-200"
              >
                Submit
              </button>
            </div>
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
            <form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-700 font-medium">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">Last Name</label>
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="border border-gray-300 p-3 w-full rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-300"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-gray-700 font-medium">Message</label>
                <textarea
                  placeholder="Write your message here"
                  className="border border-gray-300 p-3 w-full rounded-lg h-28 resize-none focus:border-blue-500 focus:ring focus:ring-blue-300"
                ></textarea>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <input
                  type="checkbox"
                  id="privacy"
                  className="w-4 h-4 text-blue-500 focus:ring-blue-300"
                />
                <label htmlFor="privacy" className="text-gray-700">
                  I agree to the{" "}
                  <span className="text-blue-500 underline">
                    Privacy Policy
                  </span>
                </label>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  className="bg-blue-600 w-full sm:w-[155px] rounded-lg text-white py-3 hover:bg-blue-700 transition duration-200"
                >
                  Submit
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
