import { useState, useEffect, useCallback } from 'react';
import { Project, Deployment } from '@/lib/types';
import { getVercelToken } from '@/lib/storage';
import { fetchVercelProjects, fetchVercelDeployments } from '@/lib/vercel';

export function useDashboardData() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [deployments, setDeployments] = useState<Deployment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const vToken = getVercelToken();

            const projectPromises: Promise<Project[]>[] = [];
            const deploymentPromises: Promise<Deployment[]>[] = [];

            if (vToken) {
                projectPromises.push(fetchVercelProjects(vToken));
                deploymentPromises.push(fetchVercelDeployments(vToken));
            }

            // Add Firebase logic here later

            const [pResults, dResults] = await Promise.all([
                Promise.all(projectPromises),
                Promise.all(deploymentPromises)
            ]);

            const allProjects = pResults.flat();
            const allDeployments = dResults.flat().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

            setProjects(allProjects);
            setDeployments(allDeployments);
            setLastUpdated(new Date());

        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 60000); // Auto-refresh every minute
        return () => clearInterval(interval);
    }, [fetchData]);

    return { projects, deployments, loading, error, lastUpdated, refresh: fetchData };
}
