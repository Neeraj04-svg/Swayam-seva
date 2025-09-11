'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { X, User, Info, LogOut } from 'lucide-react';

export default function SettingsPage() {
    const { logout } = useAuth();

    const [activeTab, setActiveTab] = useState('account');
    
    const initialUser = {
        name: 'Jagadish',
        email: 'vm9643@srmist.edu.in',
        role: 'Administrator',
        avatarUrl: 'https://via.placeholder.com/150'
    };

    // State to simulate the user's current password
    const [currentUserPassword, setCurrentUserPassword] = useState('password123');
    
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(initialUser);

    // State for the new password fields
    const [passwordFields, setPasswordFields] = useState({ newPassword: '', confirmPassword: '' });

    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'newPassword' || name === 'confirmPassword') {
            setPasswordFields(prev => ({ ...prev, [name]: value }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleCancel = () => {
        setFormData(initialUser);
        setPasswordFields({ newPassword: '', confirmPassword: ''});
        setIsEditing(false);
    };
    
    const handleSave = () => {
        // Check if user is trying to change the password
        if (passwordFields.newPassword || passwordFields.confirmPassword) {
            if (passwordFields.newPassword !== passwordFields.confirmPassword) {
                alert("Error: New passwords do not match.");
                return; // Stop the save process
            }
            if (passwordFields.newPassword.length < 8) {
                alert("Error: New password must be at least 8 characters long.");
                return; // Stop the save process
            }
            // In a real app, you would send this to a secure backend endpoint
            setCurrentUserPassword(passwordFields.newPassword);
            alert("Password has been updated successfully!");
        }

        // Save other account details (name, email)
        alert("Account details have been saved!");
        setIsEditing(false);
        setPasswordFields({ newPassword: '', confirmPassword: ''}); // Clear password fields
    };

    const handleVerifyPassword = () => {
        if (password === currentUserPassword) {
            setIsPasswordModalOpen(false);
            setIsEditing(true);
            setPassword('');
            setError('');
        } else {
            setError('Incorrect password. Please try again.');
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                Settings
            </h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Left Side Navigation */}
                <aside className="w-full md:w-1/4">
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('account')}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${activeTab === 'account' ? 'bg-gray-100 dark:bg-gray-700 font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <User size={20} />
                            Account Details
                        </button>
                        <button
                            onClick={() => setActiveTab('about')}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${activeTab === 'about' ? 'bg-gray-100 dark:bg-gray-700 font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <Info size={20} />
                            About
                        </button>
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 p-3 rounded-lg text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-900/50 transition-colors"
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </nav>
                </aside>

                {/* Right Side Content */}
                <main className="w-full md:w-3/4">
                    {activeTab === 'account' && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Account Details</h2>
                                {!isEditing && <button onClick={() => setIsPasswordModalOpen(true)} className="px-4 py-2 text-sm font-semibold text-blue-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">Edit Profile</button>}
                            </div>
                            <div className="flex items-center space-x-4 mb-6">
                                <img src={formData.avatarUrl} alt="User Avatar" className="w-20 h-20 rounded-full" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm disabled:bg-gray-200 dark:disabled:bg-gray-900 disabled:cursor-not-allowed" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Email Address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm disabled:bg-gray-200 dark:disabled:bg-gray-900 disabled:cursor-not-allowed" />
                                </div>
                            </div>
                            
                            {/* Change Password Section - Visible only in edit mode */}
                            {isEditing && (
                                <>
                                    <div className="border-t dark:border-gray-700 my-6"></div>
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Change Password</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">New Password</label>
                                            <input type="password" name="newPassword" value={passwordFields.newPassword} onChange={handleInputChange} placeholder="••••••••" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Confirm New Password</label>
                                            <input type="password" name="confirmPassword" value={passwordFields.confirmPassword} onChange={handleInputChange} placeholder="••••••••" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
                                        </div>
                                    </div>
                                </>
                            )}

                            {isEditing && (
                                <div className="mt-6 flex justify-end gap-3">
                                    <button onClick={handleCancel} className="px-6 py-2 text-sm font-semibold rounded-lg hover:bg-gray-200 dark:text-gray-200 dark:hover:bg-gray-600">Cancel</button>
                                    <button onClick={handleSave} className="px-6 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Save Changes</button>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'about' && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">About Swayam Seva</h2>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                Swayam Seva is a comprehensive civic issue reporting platform designed to connect citizens with their local municipal departments. Our goal is to streamline the process of reporting, tracking, and resolving community issues to build a better, more responsive city for everyone. This administrative portal allows officials to monitor, manage, and analyze incoming reports to allocate resources efficiently and improve public services.
                            </p>
                        </div>
                    )}
                </main>
            </div>

            {isPasswordModalOpen && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-center items-center p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-sm">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Verify Your Identity</h3>
                                <button onClick={() => { setIsPasswordModalOpen(false); setError(''); }} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><X size={20} /></button>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">To continue, please enter your current password.</p>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Password</label>
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" placeholder="••••••••" />
                                {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
                            </div>
                            <div className="mt-6 flex justify-end gap-3">
                                <button onClick={() => { setIsPasswordModalOpen(false); setError(''); }} className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-200 dark:text-gray-200 dark:hover:bg-gray-600">Cancel</button>
                                <button onClick={handleVerifyPassword} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Verify</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}