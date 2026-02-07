'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { getVercelToken, setVercelToken, getFirebaseApiKey, setFirebaseApiKey } from '@/lib/storage';

export default function SettingsPage() {
    const [vercelToken, setVToken] = useState('');
    const [firebaseKey, setFKey] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        setVToken(getVercelToken() || '');
        setFKey(getFirebaseApiKey() || '');
    }, []);

    const handleSave = () => {
        setVercelToken(vercelToken);
        setFirebaseApiKey(firebaseKey);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-8">Settings</h2>

                <div className="space-y-6">
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-4">Vercel Integration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">
                                    Access Token
                                </label>
                                <input
                                    type="password"
                                    value={vercelToken}
                                    onChange={(e) => setVToken(e.target.value)}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="vercel_..."
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Create a token at <a href="https://vercel.com/account/tokens" target="_blank" className="text-blue-400 hover:underline">vercel.com/account/tokens</a>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-4">Firebase Integration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">
                                    API Key (or Project ID for now)
                                </label>
                                <input
                                    type="text"
                                    value={firebaseKey}
                                    onChange={(e) => setFKey(e.target.value)}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="Project ID"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                        {saved ? 'Saved!' : 'Save Configuration'}
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}
