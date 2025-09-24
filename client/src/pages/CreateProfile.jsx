import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateProfile = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        headline: '',
        connections: '',
        location: '',
        profileUrl: ''
    });

    const avatarUrl = "https://i.pravatar.cc/150?img=32";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:4000/profiles',{
                method:"POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })
            const data = await response.json();
            console.log(data);
            navigate('/');
        } catch (error) {
             console.error("Error creating profile:", error)
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-6 text-green-300 text-center">Create Profile</h2>
            <div className="flex justify-center mb-4">
                <img src={avatarUrl} alt="avatar" className="w-24 h-24 rounded-full border-2 border-green-300" />
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="p-2 rounded bg-white/20 text-purple-300 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <input 
                    type="text" 
                    name="headline" 
                    placeholder="Headline" 
                    value={formData.headline} 
                    onChange={handleChange} 
                    className="p-2 rounded bg-white/20 text-purple-300 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <input 
                    type="text" 
                    name="connections" 
                    placeholder="Connections" 
                    value={formData.connections} 
                    onChange={handleChange} 
                    className="p-2 rounded bg-white/20 text-purple-300 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <input 
                    type="text" 
                    name="location" 
                    placeholder="Location" 
                    value={formData.location} 
                    onChange={handleChange} 
                    className="p-2 rounded bg-white/20 text-purple-300 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <input 
                    type="text" 
                    name="profileUrl" 
                    placeholder="Profile URL" 
                    value={formData.profileUrl} 
                    onChange={handleChange} 
                    className="p-2 rounded bg-white/20 text-purple-300 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <button type="submit" className="mt-4 p-2 bg-blue-500 rounded hover:bg-blue-600 font-medium">
                    Create Profile
                </button>
            </form>
        </div>
    )
};

export default CreateProfile;
