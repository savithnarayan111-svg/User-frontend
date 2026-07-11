import React from 'react'
import { MdPayment } from "react-icons/md";
import { IoPrint } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { Link } from 'react-router-dom';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import Typography from '@mui/material/Typography';

const Track_Order = () => {
  const completedDot = {
    backgroundColor: '#2F5D6E',
    color: '#fff',
    width: 42,
    height: 42,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }

  const pendingDot = {
    backgroundColor: '#E5E7EB',
    border: '2px solid #2F5D6E',
    color: '#000',
    width: 42,
    height: 42,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  }
  return (
    <div className='max-w-4xl mx-auto'>

      {/* Track Header */}
      <div className='py-9 text-center'>
        <h1 className='font-bold text-[35px]'>Track your order</h1>
        <h3 className='text-[16px]'>
          Enter your order details to check the current status
        </h3>
      </div>

      {/* Find Order */}
      <div className="w-full max-w-[878px] bg-white px-12 py-5 rounded-md shadow-xl">
        <h4 className="font-bold text-lg">Find your order</h4>
        <h5 className="py-1 text-sm text-gray-600">
          Enter your order ID and email address to track your order
        </h5>

        <div className="flex flex-col md:flex-row gap-[60px] mt-5">
          <div className="flex-1">
            <h3 className="font-bold mb-1">Order ID</h3>
            <input
              type="text"
              placeholder="AG-234-458"
              className="bg-[#DEEDF4] w-full p-2 text-sm outline-none rounded"
            />
          </div>

          <div className="flex-1">
            <h3 className="font-bold mb-1">Email Address</h3>
            <input
              type="email"
              placeholder="john123@gmail.com"
              className="bg-[#DEEDF4] w-full p-2 text-sm outline-none rounded"
            />
          </div>
        </div>

        <button className="bg-[#3A82A4] w-full rounded mt-5 py-2 text-white font-semibold">
          Track Order
        </button>
      </div>

      {/* Order Summary */}
      <div className="w-full max-w-[878px] bg-white rounded-md shadow-xl my-9 px-12 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="font-bold text-[20px]">Order AG-234-458</h1>
            <div className="bg-[#3DA854] px-2 text-white rounded-[2px]">
              Shipped
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-3 py-1 border">
              <MdOutlineFileDownload /> Invoice
            </button>
            <button className="flex items-center gap-2 px-3 py-1 border">
              <IoPrint /> Print
            </button>
          </div>
        </div>
        <h3 className="text-gray-600 pt-3">
          Placed on January 2, 2026
        </h3>
      </div>

      {/* Timeline */}



      <div className="w-full max-w-[878px] bg-white rounded-md shadow-xl my-9 px-8 py-10">
        <Timeline
          position="right"
          sx={{
            px: 8,
            py: 8,

            [`& .MuiTimelineItem-root:before`]: {
              flex: 0,
              padding: 0
            },

            [`& .MuiTimelineConnector-root`]: {
              backgroundColor: '#2F5D6E',
              width: '2px',
              marginTop: '-2px',
              marginBottom: '-2px'
            },

            [`& .MuiTimelineSeparator-root`]: {
              marginRight: '20px' // spacing between line & content
            }
          }}
        >
          {/* Step 1 (Completed) */}
          {/* 1 */}
          <TimelineItem sx={{ minHeight: 90 }}>
            <TimelineSeparator>

              <TimelineDot sx={pendingDot}>1</TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>

            <TimelineContent sx={{ py: 2 }}>
              <Typography fontWeight="bold">Order Confirmed</Typography>
              <Typography variant="body2" >
                Your order has been successfully placed and confirmed.
              </Typography>
              <Typography variant="caption" >
                2025-1-2 10:00AM
              </Typography>
            </TimelineContent>
          </TimelineItem>

          {/* 2 */}
          <TimelineItem sx={{ minHeight: 90 }}>
            <TimelineSeparator>
              <TimelineConnector />
              <TimelineDot sx={pendingDot}>2</TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>

            <TimelineContent sx={{ py: 2 }}>
              <Typography fontWeight="bold">Pickup Scheduled</Typography>
              <Typography variant="body2" >
                Your pickup has been scheduled and a driver will arrive soon.
              </Typography>
            </TimelineContent>
          </TimelineItem>

          {/* 3 */}
          <TimelineItem sx={{ minHeight: 90 }}>
            <TimelineSeparator>
              <TimelineConnector />
              <TimelineDot sx={pendingDot}>3</TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>

            <TimelineContent sx={{ py: 2 }}>
              <Typography fontWeight="bold">Order Picked Up</Typography>
              <Typography variant="body2" >
                Your laundry items have been collected from your location.
              </Typography>
            </TimelineContent>
          </TimelineItem>

          {/* 4 */}
          <TimelineItem sx={{ minHeight: 90 }}>
            <TimelineSeparator>
              <TimelineConnector />
              <TimelineDot sx={pendingDot}>4</TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>

            <TimelineContent sx={{ py: 2 }}>
              <Typography fontWeight="bold">In Processing</Typography>
              <Typography variant="body2" >
                Your clothes are currently being cleaned and prepared.
              </Typography>
            </TimelineContent>
          </TimelineItem>

          {/* 5 */}
          <TimelineItem sx={{ minHeight: 90 }}>
            <TimelineSeparator>
              <TimelineConnector />
              <TimelineDot sx={pendingDot}>5</TimelineDot>
            </TimelineSeparator>

            <TimelineContent sx={{ py: 2 }}>
              <Typography fontWeight="bold">Ready</Typography>
              <Typography variant="body2" color="text.secondary">
                Your order has been delivered successfully.
              </Typography>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </div>

      {/* Tracking Info */}
      <div className="w-full max-w-[878px] bg-white rounded-md shadow-xl my-9 px-12 py-8">
        <h1 className="font-bold text-[20px] mb-2">Tracking Information</h1>

        {track_order.map((t, index) => (
          <div key={index} className="grid grid-cols-2 gap-6">
            <div>
              <h1 className="font-bold">FedEX</h1>
              <h3 className="text-gray-600">{t.track}</h3>
            </div>

            <div>
              <h1 className="font-bold">Last Update</h1>
              <h3 className="text-gray-600">{t.update}</h3>
              <h3 className="text-gray-600">{t.time}</h3>
            </div>

            <div className="py-4">
              <h1 className="font-bold">Estimated Delivery</h1>
              <h3 className="text-gray-600">{t.date}</h3>
            </div>

            <div className="py-4">
              <h1 className="font-bold">Last Location</h1>
              <h3 className="text-gray-600">{t.location}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-6">
        <div className="bg-white rounded-md shadow-xl py-8 px-12 flex-1 h-[267px]">
          <h1 className='font-bold text-[20px] pb-6'>Shipping Address</h1>
          <h2 className=' font-bold'>jhon</h2>
          <h2 className='text-[#4A4A4A]'>jhon</h2>
          <h2 className='text-[#4A4A4A] text-lg'>jhon</h2>
          <h2 className='text-[#4A4A4A]'>jhon</h2>
          <h2 className='text-[#4A4A4A]'>jhon</h2>
        </div>
        <div className="bg-white rounded-md shadow-xl py-8 px-12 flex-1 h-[267px]">

          <h1 className="font-bold text-[20px] pb-6 flex items-center gap-2">
            <MdPayment />
            Payment Method
          </h1>
          <h2 className=' font-bold'>credit card</h2>
          <h2 className='text-[#4A4A4A]'>jhon</h2>
          <h2 className='text-[#4A4A4A]'>jhon</h2>
        </div>
      </div>

      {/* sixth card  */}

      <div className="w-full max-w-[878px] bg-white rounded-md shadow-xl my-9 p-9">
        <h1 className="font-bold text-center text-[20px]">Need Help with your order?</h1>
        <h4 className="text-center mt-1 font-semibold">Our support team is here to help you with any question</h4>

        {/* Buttons */}

        <div className="flex justify-center gap-6 py-6">
          <Link to="/contact"> <button className="rounded-[5px]  border-2 border-[#3A82A4] py-2 px-4 text-gray-600 hover:bg-[#3A82A4] hover:text-white">Contact support</button></Link>
          <Link to="/Order_history"><button className="rounded-[5px]  border-2 border-[#3A82A4] py-2 px-4 text-gray-600 hover:bg-[#3A82A4] hover:text-white">View order details</button></Link>
        </div>
      </div>
    </div>
  )
}

export default Track_Order