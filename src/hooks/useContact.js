import { sendContactMessage } from "../api/contact";

const useContact = () => {
    const sendMessage = async (formData) => {
        return await sendContactMessage(formData);
    };

    return { sendMessage };
};

export default useContact;