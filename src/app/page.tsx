'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { useDashboardData } from '@/hooks/useDashboardData';
import { RefreshCw, ExternalLink, GitCommit } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { projects, deployments, loading, error, lastUpdated, refresh } = useDashboardData();

  const vercelProjects = projects.filter(p => p.source === 'vercel');
  const firebaseProjects = 0; // Placeholder

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Dashboard</h2>
            <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
              <span>Overview of your projects</span>
              {lastUpdated && (
                <>
                  <span>•</span>
                  <span>Updated {lastUpdated.toLocaleTimeString()}</span>
                </>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={refresh}
              disabled={loading}
              className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-lg transition-colors border border-gray-700"
              title="Refresh Data"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <Link href="/settings">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                Configure Integrations
              </button>
            </Link>
          </div>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl">
            Error loading data: {error}. Please check your <Link href="/settings" className="underline">Settings</Link>.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Vercel Projects</h3>
            <div className="text-3xl font-bold text-white mb-1">{vercelProjects.length}</div>
            <div className="text-sm text-green-400 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              Connected
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors opacity-70">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Firebase Projects</h3>
            <div className="text-3xl font-bold text-white mb-1">{firebaseProjects}</div>
            <div className="text-sm text-gray-500">Not configured</div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Recent Deployments</h3>
            <div className="text-3xl font-bold text-blue-400 mb-1">{deployments.length}</div>
            <div className="text-sm text-gray-400">In the last fetch</div>
          </div>
        </div>

        <section className="mt-8">
          <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
          <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
            <div className="p-4 border-b border-gray-700 bg-gray-800/50">
              <div className="grid grid-cols-12 text-sm font-medium text-gray-400">
                <div className="col-span-3">Project</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Time</div>
                <div className="col-span-4">Commit</div>
                <div className="col-span-1 text-right">Link</div>
              </div>
            </div>
            <div className="divide-y divide-gray-700">
              {deployments.length === 0 && !loading && (
                <div className="p-8 text-center text-gray-500">No deployments found or not connected.</div>
              )}
              {loading && (
                <div className="p-8 text-center text-gray-500">Loading...</div>
              )}
              {deployments.map((d) => (
                <div key={d.id} className="p-4 grid grid-cols-12 items-center text-sm hover:bg-gray-700/30 transition-colors group">
                  <div className="col-span-3 font-medium text-white truncate pr-2">{d.projectId}</div>
                  <div className="col-span-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${d.status === 'READY' ? 'bg-green-500/10 text-green-400' :
                        d.status === 'ERROR' ? 'bg-red-500/10 text-red-400' :
                          d.status === 'BUILDING' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-gray-500/10 text-gray-400'
                      }`}>
                      {d.status}
                    </span>
                  </div>
                  <div className="col-span-2 text-gray-400 text-xs">
                    {new Date(d.createdAt).toLocaleString()}
                  </div>
                  <div className="col-span-4 text-gray-400 font-mono text-xs truncate flex items-center gap-2">
                    <GitCommit size={12} />
                    {d.commitMessage || 'No commit message'}
                  </div>
                  <div className="col-span-1 text-right">
                    {d.url && (
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white inline-block">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
