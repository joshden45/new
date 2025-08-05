import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Friends from "./pages/Friends";
import Messages from "./pages/Messages";
import { Toaster } from "./components/ui/toaster";
import { users, setCurrentUser } from "./mockData";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./components/ui/avatar";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// User Selection Component
const UserSelector = ({ onUserSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white shadow-xl">
        <CardHeader className="text-center pb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">SC</span>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">
            Welcome to SocialConnect
          </CardTitle>
          <p className="text-gray-600 mt-2">
            Choose a user to continue (No signup required!)
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {users.map((user) => (
              <div
                key={user.id}
                onClick={() => onUserSelect(user.id)}
                className="flex items-center space-x-4 p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all duration-200"
              >
                <Avatar className="w-14 h-14">
                  <AvatarImage src={user.profilePicture} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-500 truncate">{user.bio}</p>
                  <p className="text-xs text-gray-400">{user.location}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              This is a demo app. Select any user to explore SocialConnect!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

function App() {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleUserSelect = (userId) => {
    setCurrentUser(userId);
    setSelectedUserId(userId);
    localStorage.setItem('selectedUserId', userId.toString());
  };

  const handleLogout = () => {
    setSelectedUserId(null);
    localStorage.removeItem('selectedUserId');
  };

  useEffect(() => {
    // Check if user was previously selected
    const savedUserId = localStorage.getItem('selectedUserId');
    if (savedUserId) {
      const userId = parseInt(savedUserId);
      setCurrentUser(userId);
      setSelectedUserId(userId);
    }
    setLoading(false);

    // Optional: Test backend connection
    const testBackendConnection = async () => {
      try {
        const response = await axios.get(`${API}/`);
        console.log('Backend connected:', response.data.message);
      } catch (e) {
        console.log('Backend not connected (using mock data)');
      }
    };
    testBackendConnection();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!selectedUserId) {
    return <UserSelector onUserSelect={handleUserSelect} />;
  }

  return (
    <div className="App bg-gray-50 min-h-screen">
      <BrowserRouter>
        <Navbar onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;