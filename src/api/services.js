import api from "./api";

export const getServices = async () => {
    const res = await api.get("user/view_services/");
    return res.data;
};

export const placeOrder = async (data) => {
    const res = await api.post("user/place_order/", data);
    return res.data;
};