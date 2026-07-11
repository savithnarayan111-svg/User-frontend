import React from "react";
import { Star } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Rahul Kumar",
        role: "Customer",
        review:
            "Excellent laundry service. My clothes were cleaned perfectly and delivered on time.",
        rating: 5,
    },
    {
        id: 2,
        name: "Anjali Nair",
        role: "Customer",
        review:
            "Very professional service with easy doorstep pickup and delivery. Highly recommended.",
        rating: 5,
    },
    {
        id: 3,
        name: "Arun Das",
        role: "Customer",
        review:
            "Affordable pricing and great quality. The team provides excellent customer support.",
        rating: 4,
    },
];

function Testimonials() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-5">

                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        What Our Customers Say
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Trusted by customers for quality laundry services
                    </p>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {testimonials.map((item) => (
                        <div
                            key={item.id}
                            className="bg-gray-50 rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
                        >

                            <div className="flex mb-4">
                                {[...Array(item.rating)].map((_, index) => (
                                    <Star
                                        key={index}
                                        size={20}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                ))}
                            </div>


                            <p className="text-gray-600 leading-7 mb-6">
                                "{item.review}"
                            </p>


                            <div>
                                <h3 className="font-semibold text-gray-800">
                                    {item.name}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {item.role}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Testimonials;