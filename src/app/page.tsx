import {
  Badge,
  Button,
  Card,
  Column,
  Grid,
  Heading,
  Line,
  Meta,
  RevealFx,
  Row,
  Schema,
  Text,
  Pulse,
} from "@once-ui-system/core";
import { home, about, person, work, baseURL } from "@/resources";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  const highlights = [
    { title: "专注", description: "iOS 逆向 · Tweak · Swift / ObjC" },
    { title: "风格", description: "干净克制，重视稳定与可维护性" },
    { title: "合作", description: "接受定制开发与技术咨询" },
  ];

  return (
    <Column
      maxWidth="m"
      gap="48"
      paddingY="16"
      horizontal="center"
      s={{ paddingX: "l", paddingTop: "24", gap: "56" }}
    >
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column
        fillWidth
        horizontal="center"
        align="center"
        gap="l"
        s={{ gap: "xl", paddingX: "l", paddingTop: "xl" }}
      >
        {home.featured.display && (
          <RevealFx translateY="8" paddingBottom="8" horizontal="center">
            <Badge
              background="brand-alpha-weak"
              paddingX="12"
              paddingY="6"
              onBackground="neutral-strong"
              textVariant="label-strong-s"
              arrow={false}
              href={home.featured.href}
            >
              <Row gap="8" vertical="center" paddingY="2" wrap={false}>
                <Pulse size="s" variant="brand" style={{ transform: "scale(0.6)" }} />
                <Text variant="label-strong-m">{home.featured.title}</Text>
                {home.featured.description && (
                  <Text variant="label-default-s" onBackground="brand-weak">
                    {home.featured.description}
                  </Text>
                )}
              </Row>
            </Badge>
          </RevealFx>
        )}
        <RevealFx translateY="12" paddingBottom="4" horizontal="center">
          <Heading wrap="balance" variant="display-strong-l" align="center">
            {home.headline}
          </Heading>
        </RevealFx>
        <RevealFx translateY="16" paddingBottom="12" horizontal="center">
          <Text
            wrap="balance"
            onBackground="neutral-weak"
            variant="heading-default-xl"
            align="center"
          >
            {home.subline}
          </Text>
        </RevealFx>
        <RevealFx translateY="12" horizontal="center">
          <Row gap="12" paddingTop="12" horizontal="center" wrap>
            <Button
              id="projects"
              data-border="rounded"
              href={work.path}
              variant="primary"
              size="m"
              weight="default"
              arrowIcon
            >
              查看项目
            </Button>
            <Button
              id="about"
              data-border="rounded"
              href={`mailto:${person.email}`}
              variant="secondary"
              size="m"
              weight="default"
            >
              与我交流
            </Button>
          </Row>
        </RevealFx>
      </Column>

      <RevealFx translateY="12">
        <Grid columns="3" s={{ columns: 1 }} m={{ columns: 2 }} gap="16" fillWidth paddingX="l">
          {highlights.map((item) => (
            <Card
              key={item.title}
              padding="l"
              radius="l"
              background="surface"
              border="neutral-alpha-weak"
            >
              <Column gap="8">
                <Text variant="label-strong-s" onBackground="brand-weak">
                  {item.title}
                </Text>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  {item.description}
                </Text>
              </Column>
            </Card>
          ))}
        </Grid>
      </RevealFx>

      <RevealFx translateY="16">
        <Column fillWidth gap="24" paddingX="l">
          <Row fillWidth horizontal="center">
            <Line maxWidth="40" />
          </Row>
          <Heading as="h2" variant="display-strong-xs" align="center">
            精选项目
          </Heading>
          <Text variant="body-default-l" onBackground="neutral-weak" align="center">
            持续维护的开源作品，聚焦纯净体验。
          </Text>
          <Projects username="huami1314" limit={4} useGitHub />
        </Column>
      </RevealFx>
    </Column>
  );
}
