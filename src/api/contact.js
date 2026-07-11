import api from "./api";

export const sendContactMessage = (formData) => {
    return api.post("user/contact/", formData);
};