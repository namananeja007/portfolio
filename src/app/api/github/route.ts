import { NextResponse } from "next/server";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

interface GitHubRepoResponse {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubEventResponse {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get("username") ?? "").trim();

  if (!username || !/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(username)) {
    return NextResponse.json(
      { error: "Please provide a valid GitHub username." },
      { status: 400 }
    );
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "naman-aneja-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8&type=owner`,
        { headers }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=25`,
        { headers }
      ),
    ]);

    if (userRes.status === 404) {
      return NextResponse.json(
        { error: `GitHub user "${username}" was not found.` },
        { status: 404 }
      );
    }

    if (!userRes.ok) {
      return NextResponse.json(
        {
          error:
            "GitHub API rate limit reached or unavailable right now. Try again shortly.",
        },
        { status: userRes.status }
      );
    }

    const user: GitHubUserResponse = await userRes.json();
    const rawRepos: GitHubRepoResponse[] = reposRes.ok
      ? await reposRes.json()
      : [];
    const rawEvents: GitHubEventResponse[] = eventsRes.ok
      ? await eventsRes.json()
      : [];

    const repos = rawRepos
      .filter((r) => !r.fork)
      .slice(0, 6)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
      }));

    const events = rawEvents.slice(0, 6).map((ev) => ({
      id: ev.id,
      type: ev.type,
      repo: ev.repo.name,
      createdAt: ev.created_at,
    }));

    return NextResponse.json({
      user: {
        login: user.login,
        name: user.name,
        avatarUrl: user.avatar_url,
        url: user.html_url,
        bio: user.bio,
        publicRepos: user.public_repos,
        followers: user.followers,
        location: user.location,
      },
      repos,
      events,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach GitHub right now." },
      { status: 500 }
    );
  }
}
