import { getPosts } from "@/utils/utils";
import { Card, Column, Grid, Heading, Row, SmartLink, Text } from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";
import styles from "./Projects.module.scss";

interface ProjectsProps {
  username?: string;
  limit?: number;
  useGitHub?: boolean;
  exclude?: string[];
}

type GitHubStats = {
  stars: number | null;
  forks: number | null;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  owner: { login: string };
};

async function fetchGitHubRepos(
  username: string,
  limit: number,
): Promise<Array<{ slug: string; metadata: any }>> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${limit * 2}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        // cache for 12 hours
        next: { revalidate: 43200 },
      },
    );
    if (!res.ok) return [];
    const data: GitHubRepo[] = await res.json();

    return data
      .filter((repo) => repo.owner?.login?.toLowerCase() === username.toLowerCase())
      .filter((repo) => !repo.archived && !repo.fork)
      .filter((repo) => repo.stargazers_count > 20)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || (b.pushed_at > a.pushed_at ? 1 : -1))
      .slice(0, limit)
      .map((repo) => {
        const slug = repo.name.toLowerCase();
        return {
          slug,
          metadata: {
            title: repo.name,
            publishedAt: repo.pushed_at,
            summary: repo.description || "No description yet.",
            link: repo.html_url,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            homepage: repo.homepage,
          },
        };
      });
  } catch {
    return [];
  }
}

async function fetchGitHubStats(url?: string): Promise<GitHubStats> {
  if (!url) return { stars: null, forks: null };
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/i);
  if (!match) return { stars: null, forks: null };

  const [_, owner, repo] = match;
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      // cache stats for 12 hours to avoid rate limits
      next: { revalidate: 43200 },
    });
    if (!res.ok) return { stars: null, forks: null };
    const data = await res.json();
    return {
      stars: typeof data.stargazers_count === "number" ? data.stargazers_count : null,
      forks: typeof data.forks_count === "number" ? data.forks_count : null,
    };
  } catch {
    return { stars: null, forks: null };
  }
}

export async function Projects({
  username = "huami1314",
  limit = 6,
  useGitHub = true,
  exclude = [],
}: ProjectsProps) {
  let displayedProjects: Array<{ slug: string; metadata: any }> = [];

  if (useGitHub) {
    const repos = await fetchGitHubRepos(username, limit);
    displayedProjects = repos.filter((repo) => !exclude.includes(repo.slug));
  }

  // Fallback to local MDX if GitHub 拉取失败或被阻断
  if (!useGitHub || displayedProjects.length === 0) {
    let allProjects = getPosts(["src", "app", "work", "projects"]);

    if (exclude && exclude.length > 0) {
      allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
    }

    const sortedProjects = allProjects.sort((a, b) => {
      return (
        new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime()
      );
    });

    displayedProjects = sortedProjects.slice(0, limit);
  }

  const statsArray = await Promise.all(
    displayedProjects.map((post) => fetchGitHubStats(post.metadata.link)),
  );
  const statsMap = new Map<string, GitHubStats>();
  displayedProjects.forEach((post, idx) => {
    const fallback: GitHubStats = {
      stars:
        typeof post.metadata.stars === "number" && !Number.isNaN(post.metadata.stars)
          ? post.metadata.stars
          : null,
      forks:
        typeof post.metadata.forks === "number" && !Number.isNaN(post.metadata.forks)
          ? post.metadata.forks
          : null,
    };
    const remote = statsArray[idx];
    statsMap.set(post.slug, {
      stars: remote.stars ?? fallback.stars,
      forks: remote.forks ?? fallback.forks,
    });
  });

  return (
    <Grid
      columns="2"
      s={{ columns: 1 }}
      gap="16"
      fillWidth
      className={styles.grid}
    >
      {displayedProjects.map((post) => (
        <Card
          key={post.slug}
          padding="l"
          radius="l"
          background="surface"
          border="neutral-alpha-weak"
          className={styles.card}
        >
          <Column gap="m" flex={1} style={{ height: "100%" }}>
            <Row horizontal="between" vertical="center" className={styles.meta}>
              <Row gap="8" vertical="center">
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {post.metadata.publishedAt ? formatDate(post.metadata.publishedAt, false) : ""}
                </Text>
              </Row>
              {(() => {
                const current = statsMap.get(post.slug);
                if (!current) return null;
                const hasData = current.stars != null || current.forks != null;
                if (!hasData) return null;
                return (
                  <Row gap="8" vertical="center">
                    {current.stars != null && (
                      <Text variant="label-default-s" onBackground="brand-weak">
                        ⭐ {current.stars}
                      </Text>
                    )}
                    {current.forks != null && (
                      <Text variant="label-default-s" onBackground="neutral-weak">
                        🍴 {current.forks}
                      </Text>
                    )}
                  </Row>
                );
              })()}
            </Row>
            <Heading as="h3" variant="heading-strong-l" wrap="balance">
              {post.metadata.title}
            </Heading>
            <Text
              variant="body-default-m"
              onBackground="neutral-weak"
              className={styles.summary}
            >
              {post.metadata.summary}
            </Text>
            <Row gap="16" wrap className={styles.actions}>
              {post.metadata.homepage ? (
                <>
                  <SmartLink
                    suffixIcon="arrowRight"
                    href={post.metadata.homepage}
                    style={{ margin: 0 }}
                  >
                    了解详情
                  </SmartLink>
                  {post.metadata.link && (
                    <SmartLink
                      suffixIcon="arrowUpRightFromSquare"
                      href={post.metadata.link}
                      style={{ margin: 0 }}
                    >
                      GitHub
                    </SmartLink>
                  )}
                </>
              ) : (
                post.metadata.link && (
                  <SmartLink
                    suffixIcon="arrowUpRightFromSquare"
                    href={post.metadata.link}
                    style={{ margin: 0 }}
                  >
                    GitHub
                  </SmartLink>
                )
              )}
            </Row>
          </Column>
        </Card>
      ))}
    </Grid>
  );
}
