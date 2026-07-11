import { useEffect, useState } from "react";
import { getServices, placeOrder } from "../api/services";

const usePlaceOrder = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const data = await getServices();
            setServices(data);
        } catch (error) {
            console.log(error);
        }
    };

    const submitOrder = async (formData) => {
        return await placeOrder(formData);
    };

    return {
        services,
        submitOrder,
    };
};

export default usePlaceOrder;