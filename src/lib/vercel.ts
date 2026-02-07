import { Project, Deployment } from "./types";

const VERCEL_API_BASE = "https://api.vercel.com";

export async function fetchVercelProjects(token: string): Promise<Project[]> {
    const res = await fetch(`${VERCEL_API_BASE}/v9/projects`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        if (res.status === 401) throw new Error("Invalid Vercel Token");
        throw new Error("Failed to fetch projects");
    }

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.projects.map((p: any) => ({
        id: p.id,
        name: p.name,
        status: p.latestDeployments?.[0]?.readyState || "READY", // simplified mapping
        updatedAt: p.updatedAt,
        framework: p.framework,
        source: "vercel",
    }));
}

export async function fetchVercelDeployments(token: string): Promise<Deployment[]> {
    // limit to 5 recent deployments
    const res = await fetch(`${VERCEL_API_BASE}/v6/deployments?limit=5`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch deployments");
    }

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.deployments.map((d: any) => ({
        id: d.uid,
        projectId: d.projectId, // This might need mapping to project name if needed
        status: d.state,
        url: d.url ? `https://${d.url}` : undefined,
        createdAt: d.created,
        commitMessage: d.meta?.githubCommitMessage,
        author: d.meta?.githubCommitAuthorName,
    }));
}
