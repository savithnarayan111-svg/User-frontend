import { useEffect, useState } from "react";
import { getServices } from "../api/services";

const useServices = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchServices = async () => {
        try {
            const data = await getServices();
            setServices(data);
        } catch (err) {
            console.log(err);
            setError("Failed to load services");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    return {
        services,
        loading,
        error,
        fetchServices,
    };
};

export default useServices;