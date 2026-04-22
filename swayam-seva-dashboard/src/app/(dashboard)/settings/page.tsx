'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { X, User, LogOut, ChevronRight, Shield, Bell, Key } from 'lucide-react';

export default function SettingsPage() {
    const { logout } = useAuth();
    const router = useRouter();
    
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
        <div className="max-w-4xl mx-auto py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white border-l-4 border-blue-600 pl-4">
                Settings & Preferences
            </h1>

            {/* GOV.UK Style List Layout */}
            <div className="bg-white dark:bg-[#111] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden mb-8">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-blue-600 text-white">
                  <h2 className="text-lg font-bold">Account Management</h2>
                </div>
                
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                    
                    {/* Edit Profile Row */}
                    {!isEditing ? (
                        <button onClick={() => setIsPasswordModalOpen(true)} className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group text-left">
                            <div className="flex flex-col">
                                <p className="font-semibold text-lg text-blue-600 dark:text-blue-400 group-hover:underline flex items-center gap-2">
                                  <User size={18} /> Edit Profile Details
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Update your official name, email address, and avatar.</p>
                            </div>
                            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600" />
                        </button>
                    ) : (
                        <div className="p-6 bg-blue-50/30 dark:bg-blue-900/10">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Editing Profile</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                                <div className="flex flex-col items-center space-y-3">
                                    <img src={formData.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-md" />
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm" />
                                    </div>
                                    
                                    <div className="border-t border-gray-200 dark:border-gray-800 my-4 pt-4">
                                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Change Security Credentials</h4>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">New Password (Optional)</label>
                                                <input type="password" name="newPassword" value={passwordFields.newPassword} onChange={handleInputChange} placeholder="••••••••" className="w-full px-4 py-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                                                <input type="password" name="confirmPassword" value={passwordFields.confirmPassword} onChange={handleInputChange} placeholder="••••••••" className="w-full px-4 py-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">
                                        <button onClick={handleCancel} className="px-5 py-2.5 text-sm font-bold border border-gray-300 rounded-lg hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors">Cancel</button>
                                        <button onClick={handleSave} className="px-5 py-2.5 text-sm font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors shadow-md">Save Changes</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Official System Links */}
                    {/* Official System Links */}
                    <button onClick={() => alert("Notification Preferences are currently managed via the central SMS gateway.")} className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group text-left">
                        <div className="flex flex-col">
                            <p className="font-semibold text-lg text-blue-600 dark:text-blue-400 group-hover:underline flex items-center gap-2">
                                <Shield size={18} /> Notification Preferences
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage email and SMS alerts for citizen reports.</p>
                        </div>
                        <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600" />
                    </button>
                    
                    <button onClick={() => {
                        logout();
                        window.location.href = '/login';
                    }} className="w-full flex items-center justify-between p-6 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group text-left">
                        <div className="flex flex-col">
                            <p className="font-semibold text-lg text-red-600 dark:text-red-400 group-hover:underline flex items-center gap-2">
                                <LogOut size={18} /> Sign Out of Platform
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Securely terminate your active administrative session.</p>
                        </div>
                        <ChevronRight className="w-6 h-6 text-red-400 group-hover:text-red-600" />
                    </button>
                </div>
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
