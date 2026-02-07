export interface Project {
    id: string;
    name: string;
    status: 'READY' | 'ERROR' | 'BUILDING' | 'QUEUED' | 'CANCELED';
    updatedAt: string;
    framework?: string;
    source?: 'vercel' | 'firebase';
}

export interface Deployment {
    id: string;
    projectId: string;
    status: 'READY' | 'ERROR' | 'BUILDING' | 'QUEUED' | 'CANCELED';
    url?: string;
    createdAt: string;
    commitMessage?: string;
    author?: string;
}

export interface IntegrationConfig {
    id: string;
    type: 'vercel' | 'firebase';
    apiKey: string;
    name: string;
}

export interface DashboardData {
    projects: Project[];
    recentDeployments: Deployment[];
    lastUpdated: string;
}
