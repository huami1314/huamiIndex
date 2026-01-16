import { Card, Column, Grid, Heading, SmartLink, Tag, Text } from "@once-ui-system/core";
import styles from "./ProjectGrid.module.scss";

interface Project {
  slug: string;
  metadata: {
    title: string;
    summary: string;
    link?: string;
    publishedAt: string;
  };
}

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <Grid
      columns="2"
      s={{ columns: 1 }}
      gap="m"
      fillWidth
      paddingX="l"
      marginBottom="32"
      className={styles.grid}
    >
      {projects.map((post) => (
        <SmartLink
          key={post.slug}
          href={post.metadata.link || `/work/${post.slug}`}
          className={styles.link}
        >
          <Card
            padding="m"
            radius="l"
            border="neutral-alpha-weak"
            background="surface"
            className={styles.card}
          >
            <Column gap="m" fillWidth style={{ height: "100%" }}>
              <Heading as="h3" variant="heading-strong-m">
                {post.metadata.title}
              </Heading>
              <Text
                variant="body-default-s"
                onBackground="neutral-weak"
                className={styles.summary}
              >
                {post.metadata.summary}
              </Text>
              <Column marginTop="auto">
                <Tag variant="neutral" size="s">
                  {post.metadata.link?.includes("github") ? "GitHub" : "Project"}
                </Tag>
              </Column>
            </Column>
          </Card>
        </SmartLink>
      ))}
    </Grid>
  );
}
