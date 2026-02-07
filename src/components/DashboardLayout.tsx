import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Settings, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-gray-900 text-white font-sans">
            <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        UniDash
                    </h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <NavLink href="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
                    <NavLink href="/activity" icon={<Activity size={20} />} label="Activity" />
                    <NavLink href="/settings" icon={<Settings size={20} />} label="Settings" />
                </nav>
                <div className="p-4 border-t border-gray-700 text-xs text-gray-500 text-center">
                    &copy; 2026 UniDash Inc.
                </div>
            </aside>
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                "hover:bg-gray-700 text-gray-300 hover:text-white"
            )}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}
