import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EditProfile from './EditProfile'

const Profiles = () => {
    const [users, setUser] = useState([])

    const avatarUrl = "https://i.pravatar.cc/150?img=32";

    const handleDelete = async(id) => {
         try {
                const response = await fetch('http://localhost:4000/profiles', {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body:JSON.stringify({id: id})
                })
                const data = await response.json();
                console.log("Profile deleted", data);
                setUser(prevUser => prevUser.filter(user => user.id !== id))
            } catch (error) {
                console.error("Error deleting profile:", error)
        }
    };  

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                const response = await fetch('http://localhost:4000/profiles', {
                    method: "GET",
                    headers: { "Content-Type": "application/json" }
                })
                const data = await response.json()
                setUser(data)
            } catch (error) {
                console.error("Error fetching profiles:", error);
            }
        }
        fetchProfiles()
    }, [])

    return (
        <div className="min-h-screen p-6 text-white">
            <h1 className="text-4xl font-bold mb-8 text-center text-green-300">LinkedIn Profiles</h1>
            {users.length > 0 ? (
                <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {users.map((profile) => (
                        <li key={profile.id} className='bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transform transition-all duration-300'>
                            <img src={avatarUrl} alt="avatar" className="w-24 h-24 rounded-full mb-4 border-2 border-green-300"/>
                            <div className="text-center bg mb-4">
                                <p className='text-xl font-semibold text-blue-300'>{profile.name}</p>
                                <p className='text-lg text-yellow-300'>{profile.headline}</p>
                                <p className='text-lg text-orange-300'>Connections: {profile.connections}</p>
                                <p className='text-gray-200 mt-1'>{profile.location}</p>
                            </div>
                            <a 
                                href={profile.profileUrl} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className='mt-2 text-green-300 font-medium hover:underline'
                            >
                                View LinkedIn
                            </a>
                            <div className="mt-4 flex gap-4">
                                <Link to={'/edit-profile'}  state={profile} className="px-4 text-sm py-2 bg-green-500 text-white rounded hover:bg-blue-600">
                                    Edit Profile
                                </Link>
                                <button
                                 onClick={() => handleDelete(profile.id)}
                                 className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center text-red-400 text-xl">No Users Found</p>
            )}
        </div>
    )
}

export default Profiles
