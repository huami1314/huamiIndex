import { About, Home, Person, Social, Work } from "@/types";
import { Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Huami",
  lastName: "",
  name: "Huami",
  role: "iOS Reverse Engineer & Developer",
  avatar: "/images/avatar.jpg",
  email: "huami@example.com",
  location: "Asia/HongKong",
  languages: ["中文", "English"],
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/huami1314",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: person.avatar,
  label: "首页",
  title: `${person.name} · iOS 工程师`,
  description: `${person.name} 的极简作品集，聚焦 iOS 逆向与 Tweak 开发`,
  headline: <>把时间花在把事情做对</>,
  featured: {
    display: true,
    title: <>Made with care</>,
    description: undefined,
    href: "/work/dyyy",
  },
  subline: (
    <>
      Hi，我是 <Text as="span" size="xl" weight="strong">Huami</Text>，一名 iOS 开发者。
      <br />
      专注 iOS 逆向与 Tweak，让产品更纯净、更克制。
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "关于",
  title: `关于 – ${person.name}`,
  description: `了解 ${person.name}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "简介",
    description: (
      <>
        Huami 专注 iOS 逆向、Tweak 及原生开发，长期打磨 DYYY、TrollFools、SuperIcons 等作品。
        关注体验纯净度、稳定性与可维护性，也善于用工程化手段让产品长期可迭代。
        在越狱环境、系统机制和 UI 细节之间平衡，确保每个版本都能带来顺畅一致的体验。
      </>
    ),
  },
  work: {
    display: false,
    title: "工作经历",
    experiences: [],
  },
  studies: {
    display: false,
    title: "教育背景",
    institutions: [],
  },
  technical: {
    display: true,
    title: "技术栈",
    skills: [
      {
        title: "iOS 逆向开发",
        description: (
          <>
            Logos / Theos / Objective-C Runtime，熟悉 hook、注入、私有 API 调研与协议逆向，
            关注兼容性与安全策略，能快速定位并修复系统版本差异带来的问题。
          </>
        ),
        tags: [
          { name: "Logos", icon: "code" },
          { name: "Theos", icon: "terminal" },
        ],
        images: [],
      },
      {
        title: "iOS 原生开发",
        description: (
          <>
            Swift / Objective-C / SwiftUI / UIKit，掌握响应式布局、性能优化、并发模型，
            能在动画细节、无障碍与网络稳定性之间取得平衡，持续交付可维护的客户端。
          </>
        ),
        tags: [
          { name: "Swift", icon: "swift" },
          { name: "iOS", icon: "apple" },
        ],
        images: [],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "项目",
  title: `项目 – ${person.name}`,
  description: `${person.name} 的开源项目`,
};

export { person, social, home, about, work };
