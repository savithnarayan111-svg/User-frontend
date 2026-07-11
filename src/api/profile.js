import api from "./api";

export const changePassword = async (formData) => {
    return await api.post("user/change_password/", formData);
};

export const viewProfile = () => {
    return api.get("user/view_profile/");
};

export const updateProfile = (profileData) => {
    return api.post("user/update_profile/", profileData);
};