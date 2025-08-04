import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaVenusMars, FaInfoCircle } from 'react-icons/fa';
import Editmodel from './Editmodel.jsx';
import { useState } from 'react';



const Profile = ({ user }) => {


  const [isEditModalOpen, setIsEditModalOpen] = useState(false); 
  
  
  const [userData, setUserData] = useState(user || {
    fullName: "John Doe",
    email: "john@example.com",
    phonenumber: "+1234567890",
    photo: "",
    gender: "Male",
    address: "123 Main St",
    city: "New York",
    state: "NY",
    district: "Manhattan",
    status: "Active"
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-blue-600 p-6 text-white">
          <div className="flex items-center space-x-4">
            <div className="relative">
              {userData.photo ? (
                <img 
                  src={userData.photo} 
                  alt="Profile" 
                  className="w-20 h-20 rounded-full border-4 border-white object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-400 flex items-center justify-center text-3xl font-bold">
                  {userData.fullName.charAt(0)}
                </div>
              )}
              <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white ${
                userData.status === "Active" ? "bg-green-500" : "bg-red-500"
              }`}></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{userData.fullName}</h1>
              <p className="flex items-center">
                <FaInfoCircle className="mr-1" />
                <span className="capitalize">{userData.status} Account</span>
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Personal Information</h2>
            
            <div className="flex items-start space-x-3">
              <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                <FaUser />
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium">{userData.fullName}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{userData.email}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-purple-100 p-2 rounded-full text-purple-600">
                <FaPhone />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-medium">{userData.phonenumber}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-pink-100 p-2 rounded-full text-pink-600">
                <FaVenusMars />
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium capitalize">{userData.gender.toLowerCase()}</p>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Address Information</h2>
            
            <div className="flex items-start space-x-3">
              <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium">{userData.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">City</p>
                <p className="font-medium">{userData.city}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">State</p>
                <p className="font-medium">{userData.state}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">District</p>
                <p className="font-medium">{userData.district}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
            Edit Profile
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Change Password
          </button>
        </div>
      </div>


       {Editmodel && (
        <Editmodel 
          user={userData} 
          onClose={() => Editmodel(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Profile;