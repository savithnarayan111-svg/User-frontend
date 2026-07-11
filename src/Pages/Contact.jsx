import React, { useState } from 'react'
import contact from "../assets/contact.png"
import { IoCallOutline } from "react-icons/io5";
import { CiLocationOn, CiMail } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import useContact from "../hooks/useContact"
import ConfirmActionModal from "../Components/ConfirmActionModal"
import { toast } from "react-toastify";

const Contact = () => {
  const { sendMessage } = useContact();

  const [showConfirm, setShowConfirm] = useState(false);
  const [formRef, setFormRef] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOpenConfirm = (e) => {
    e.preventDefault();
    setFormRef(e.target);
    setShowConfirm(true);
  };

  const handleConfirmSend = async () => {
    if (!formRef) return;

    const formData = {
      name: formRef.name.value,
      email: formRef.email.value,
      subject: formRef.subject.value,
      message: formRef.message.value,
    };

    try {
      setLoading(true);
      await sendMessage(formData);

      toast.success("Message sent successfully!");
      formRef.reset();
      setShowConfirm(false);
    } catch (error) {
      console.error(error);
      toast.error("Error sending message");
      setShowConfirm(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className='relative'>
        <img src={contact} className='w-full' alt="contact" />
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <h1 className='text-2xl font-semibold'>Contact Us</h1>
          <h4 className='text-[#3A82A4]'>
            Have questions? We're here to help. Reach out to us anytime.
          </h4>
        </div>
      </div>

      <div className='flex gap-8 justify-between p-15'>
        <div className='bg-white w-1/2 h-1/2 rounded-xl shadow-xl p-15'>
          <h1 className='pb-15 text-2xl font-semibold'>Get in Touch</h1>

          <div className="space-y-13">
            <div className="flex items-center gap-4">
              <div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
                <CiLocationOn />
              </div>
              <div>
                <h2 className="font-bold text-lg">Visit Us</h2>
                <p className="text-[#4D4D4D]">123 Laundry Lane</p>
                <p className="text-[#4D4D4D]">Clean City, ST 12345</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
                <IoCallOutline />
              </div>
              <div>
                <h2 className="font-bold text-lg">Call Us</h2>
                <p className="text-[#4D4D4D]">(555) 123-4567</p>
                <p className="text-[#4D4D4D]">Mon-Sat 8am-8pm</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
                <CiMail />
              </div>
              <div>
                <h2 className="font-bold text-lg">Email Us</h2>
                <p className="text-[#4D4D4D]">info@comfortpluslaundry.com</p>
                <p className="text-[#4D4D4D]">We reply within 24 hours</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
                <IoMdTime />
              </div>
              <div>
                <h2 className="font-bold text-lg">Business Hours</h2>
                <p className="text-gray-600">Monday - Saturday: 8:00 AM - 8:00 PM</p>
                <p className="text-gray-600">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleOpenConfirm}
          className='bg-white w-1/2 h-1/2 rounded-xl shadow-xl p-15'
        >
          <h1 className='pb-15 text-2xl font-semibold'>Send us a Message</h1>

          <div className="flex gap-4">
            <div className="flex-1">
              <h3 className="pb-1">Name</h3>
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                className="w-full h-[50px] bg-gray-200 p-2 text-sm rounded-md"
                required
              />
            </div>

            <div className="flex-1">
              <h3 className="pb-1">Email</h3>
              <input
                name="email"
                type="email"
                placeholder="Your@gmail.com"
                className="w-full h-[50px] p-2 text-sm rounded-md bg-gray-200"
                required
              />
            </div>
          </div>

          <h3 className="pb-1 mt-4">Subject</h3>
          <input
            name="subject"
            type="text"
            placeholder="How can we help?"
            className="w-full h-[50px] p-2 text-sm rounded-md bg-gray-200"
            required
          />

          <div className="mt-4">
            <h3 className="pb-1">Message</h3>
            <textarea
              name="message"
              placeholder="Type your message here..."
              className="w-full h-[120px] bg-gray-200 p-2 text-sm rounded-md"
              required
            ></textarea>
          </div>

          <div className='pb-15 pt-5'>
            <button
              type="submit"
              className='bg-[#3A82A4] text-white w-full py-4 rounded-md'
            >
              Send Message
            </button>
          </div>
        </form>
      </div>

      <ConfirmActionModal
        isOpen={showConfirm}
        title="Send Message"
        message="Are you sure you want to send this message?"
        confirmText="Yes, Send"
        cancelText="Cancel"
        onConfirm={handleConfirmSend}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />
    </>
  )
}

export default Contact