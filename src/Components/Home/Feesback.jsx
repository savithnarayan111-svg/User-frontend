import React from "react";
import satisfaction from "../../assets/satisfaction.png";
import quality from "../../assets/quality.png";

const Feesback = () => {
    return (
        <>
            <div className="flex bg-[#BACCD4] p-15 justify-between">

                <div>
                    <h2 className="text-[35px] font-bold">
                        <span className="text-[#61D2A4]">Trusted </span>
                        by Thousands <br />
                        of Happy Customers
                    </h2>

                    <p className="pt-3 pb-6">
                        Don't just take our word for it. Here's what our customers have to say.
                    </p>

                    <div className="space-y-5">

                        {/* Card 1 */}
                        <div className="bg-[#86BBD3] rounded-[10px] w-[544px] h-[127px] p-5 flex items-center gap-4 border border-transparent hover:border-[3px] hover:border-[#3A82A4] transition-all duration-300">

                            <img
                                src={satisfaction}
                                alt="Satisfaction"
                                className="w-12 h-12"
                            />

                            <div>
                                <h4 className="text-[20px] text-white">
                                    Satisfaction Guaranteed
                                </h4>

                                <span className="text-white">
                                    If you're not happy with our service,
                                    we'll re-clean your <br />
                                    items for free.
                                </span>
                            </div>

                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#86BBD3] rounded-[10px] w-[544px] h-[127px] p-5 flex items-center gap-4 border border-transparent hover:border-[3px] hover:border-[#3A82A4] transition-all duration-300">

                            <img
                                src={quality}
                                alt="Quality"
                                className="w-12 h-12"
                            />

                            <div>
                                <h4 className="text-[20px] text-white">
                                    Top Rated Quality
                                </h4>

                                <span className="text-white">
                                    4.9/5 stars from over 2,000 reviews.
                                </span>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Review */}

                <div className="w-[600px] h-[367px] bg-white rounded-[20px] px-15 pt-9">

                    <div className="text-yellow-500 text-[50px]">
                        ★★★★★
                    </div>

                    <p className="text-[20px] pb-9">
                        Comfort Plus has been a game-changer for my busy
                        schedule. The quality is exceptional and the
                        convenience is unbeatable.
                    </p>

                    <div className="flex items-center gap-4">

                        <img
                            src="https://i.pravatar.cc/40"
                            alt="user"
                            className="w-12 h-12 rounded-full"
                        />

                        <div>
                            <p className="font-bold text-[26px]">
                                Sarah Jenkins
                            </p>

                            <p className="text-gray-500">
                                Regular Customer
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
};

export default Feesback;