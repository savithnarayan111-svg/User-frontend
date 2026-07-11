import { useEffect, useState } from "react";
import { viewProfile, updateProfile } from "../api/profile";

const useProfile = () => {
    const [profile, setProfile] = useState({
        first_name: "",
        email: "",
        phone: ""
    });

    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [showConfirm, setShowConfirm] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await viewProfile();
            setProfile({
                first_name: res.data.first_name || "",
                email: res.data.email || "",
                phone: res.data.phone || ""
            });
        } catch (err) {
            console.log("Profile fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSaveClick = (e) => {
        e.preventDefault();
        if (!editing) return;
        setShowConfirm(true);
    };

    const confirmSave = async () => {
        try {
            setSaving(true);
            await updateProfile(profile);

            setEditing(false);
            setMessage("Profile updated successfully ✅");
            setShowConfirm(false);

            setTimeout(() => setMessage(""), 3000);
        } catch (err) {
            setMessage("Update failed ❌");
            console.log("Update error:", err.response?.data || err);
            setShowConfirm(false);
        } finally {
            setSaving(false);
        }
    };

    return {
        profile,
        setProfile,
        editing,
        setEditing,
        loading,
        message,
        showConfirm,
        saving,
        handleChange,
        handleSaveClick,
        confirmSave,
        setShowConfirm,
    };
};

export default useProfile;