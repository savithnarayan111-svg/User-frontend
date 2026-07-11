import React from 'react'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'
import usePlaceOrder from '../hooks/usePlaceOrder';

const Place_order = () => {
    const navigate = useNavigate();
    const { services, submitOrder } = usePlaceOrder();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = {
            name: e.target.name.value,
            phone: e.target.phone.value,
            email: e.target.email.value,
            address: e.target.street.value, // Backend expects address
            city: e.target.city.value,
            zipcode: e.target.zipcode.value,
            service: e.target.service.value,
            size: e.target.size.value,
            date: e.target.date.value,
            time: e.target.time.value,
        };

        try {
            await submitOrder(formData);

            alert("Order Confirmed");
            navigate("/checkout");
        } catch (error) {
            console.log(error);
            alert("Failed to place order");
        }
    };

    return (
        <section className='max-w-4xl mx-auto my-10 rounded-xl shadow-lg'>
            <div className='mt-[30px]'>
                <div className='bg-[#3A82A4] rounded-t-xl'>
                    <h1 className='pt-9 pl-9 text-2xl font-bold'>Schedule a Pickup</h1>
                    <h2 className='pl-9 pb-5 pt-2'>Fill out the form below and we'll handle the rest.</h2>
                </div>

                <div className='bg-[#DEEDF4]'>
                    <form onSubmit={handleSubmit}>

                        {/* CONTACT INFORMATION */}
                        <div className="px-[50px] py-5">
                            <h1 className="text-lg pb-5 font-semibold">Contact Information</h1>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <h3 className="pb-1">Full Name</h3>
                                        <input
                                            type="text"
                                            placeholder="Enter Full Name"
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="name"
                                            required
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="pb-1">Phone Number</h3>
                                        <input
                                            type="text"
                                            placeholder="1234567890"
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="phone"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="pb-1">Email Address</h3>
                                    <input
                                        type="email"
                                        placeholder="Your@gmail.com"
                                        className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                        name="email"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* PICKUP ADDRESS */}
                        <div className="px-[50px] py-5">
                            <h1 className="text-lg pb-8 font-semibold">Pickup Address</h1>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="pb-1">Street Address</h3>
                                    <input
                                        type="text"
                                        placeholder="123 Main St, Apt 4B"
                                        className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                        name="street"
                                        required
                                    />
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <h3 className="pb-1">City</h3>
                                        <input
                                            type="text"
                                            placeholder="New York"
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="city"
                                            required
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="pb-1">Zip Code</h3>
                                        <input
                                            type="text"
                                            placeholder="10001"
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="zipcode"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SERVICE DETAILS */}
                        <div className="px-[50px] py-5">
                            <h1 className="text-lg pb-8 font-semibold">Service Details</h1>

                            <div className="space-y-4">

                                {/* Service */}
                                <div>
                                    <h3 className="pb-1">Select Service</h3>

                                    <select
                                        name="service"
                                        className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Select a service...
                                        </option>

                                        {services.map((item) => (
                                            <option key={item.id} value={item.service_type}>
                                                {item.service_type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Size */}
                                <div>
                                    <h3 className="font-bold pb-2">Select Size</h3>
                                    <div className='flex space-x-9'>
                                        <label className="flex items-center gap-2">
                                            <input type="radio" name="size" value="small" required />
                                            Small
                                        </label>

                                        <label className="flex items-center gap-2">
                                            <input type="radio" name="size" value="large" required />
                                            Large
                                        </label>

                                        <label className="flex items-center gap-2">
                                            <input type="radio" name="size" value="others" required />
                                            Others
                                        </label>
                                    </div>
                                </div>

                                {/* Date and time */}
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <h3 className="pb-1">Select Date</h3>
                                        <input
                                            type="date"
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="date"
                                            required
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="pb-1">Time</h3>
                                        <select
                                            className="w-full h-[50px] bg-white p-2 text-sm rounded-md"
                                            name="time"
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled hidden>Select a Time</option>
                                            <option value="morning">Morning (8am - 12pm)</option>
                                            <option value="afternoon">Afternoon (12pm - 4pm)</option>
                                            <option value="evening">Evening (4pm - 8pm)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-center mt-10">
                                <button
                                    type="submit"
                                    className="bg-[#3A82A4] rounded-md py-3 px-6 w-full text-white"
                                >
                                    Request Pickup
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Place_order;