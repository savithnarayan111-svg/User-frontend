import React from "react";

function HowItWorks() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-5">

                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        How It Works
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Clean laundry in 3 simple steps.
                    </p>
                </div>


                <div className="my-30">
                    <div className="relative flex justify-between items-center max-w-4xl mx-auto">

                        {/* Connecting Line */}
                        <div className="absolute top-5 left-1/8 right-1/8 h-[2px] bg-gray-300 z-0"></div>


                        {/* Step 1 */}
                        <div className="flex flex-col items-center relative z-10">

                            <div className="w-10 h-10 flex items-center justify-center rounded-full text-[#3A82A4] bg-[#BACCD4] font-bold transition-transform duration-300 hover:scale-110">
                                01
                            </div>

                            <h4 className="mt-3 font-semibold">
                                Schedule Pickup
                            </h4>

                            <p className="text-sm text-gray-500 text-center">
                                Book a slot via website or app.
                            </p>

                        </div>


                        {/* Step 2 */}
                        <div className="flex flex-col items-center relative z-10">

                            <div className="w-10 h-10 flex items-center justify-center rounded-full text-[#3A82A4] bg-[#BACCD4] font-bold transition-transform duration-300 hover:scale-110">
                                02
                            </div>

                            <h4 className="mt-3 font-semibold">
                                We Clean
                            </h4>

                            <p className="text-sm text-gray-500 text-center">
                                Expert washing, drying and folding.
                            </p>

                        </div>


                        {/* Step 3 */}
                        <div className="flex flex-col items-center relative z-10">

                            <div className="w-10 h-10 flex items-center justify-center rounded-full text-[#3A82A4] bg-[#BACCD4] font-bold transition-transform duration-300 hover:scale-110">
                                03
                            </div>

                            <h4 className="mt-3 font-semibold">
                                We Deliver
                            </h4>

                            <p className="text-sm text-gray-500 text-center">
                                Fresh clothes delivered to your door.
                            </p>

                        </div>


                    </div>
                </div>

            </div>
        </section>
    );
}

export default HowItWorks;