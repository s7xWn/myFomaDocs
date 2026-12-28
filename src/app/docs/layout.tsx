import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { SidebarHover } from "@/components/sidebar-hover";
import {
  AppWindow,
  Book,
  BriefcaseBusiness,
  Database,
  FlaskConical,
  House,
  Pen,
  RussianRuble,
  Settings,
  Shield,
  Smartphone,
  TabletSmartphone,
  Terminal,
  Wrench,
} from "lucide-react";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tabs={[
        {
          title: "Общее",
          description: "Главная страница документации",
          url: "/docs",
          icon: (
            <div className="flex size-full items-center justify-center">
              <House size={16} />
            </div>
          ),
        },
        {
          title: "Программы / утилиты",
          description: "Для Windows, Linux, Mac",
          url: "/docs/programs",
          icon: (
            <div className="flex size-full items-center justify-center">
              <AppWindow size={16} />
            </div>
          ),
        },
        {
          title: "Computer Science",
          description: "База всего",
          url: "/docs/computer-science",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Book size={16} />
            </div>
          ),
        },
        {
          title: "Databases",
          description: "SQL : PostgreSQL, SQLite, MySQL",
          url: "/docs/databases",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Database size={16} />
            </div>
          ),
        },
        {
          title: "DevOps",
          description: "Linux, CI/CD, Docker, k8s, IaC, Monitoring",
          url: "/docs/devops",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Terminal size={16} />
            </div>
          ),
        },
        {
          title: "Cybersecurity",
          description:
            "AppSec, Pentester, DevSecOps, SOC Analyst / Security Analyst",
          url: "/docs/cybersecurity",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Shield size={16} />
            </div>
          ),
        },
        {
          title: "Backend",
          description: "C#, Go, Java, NodeJS, PHP, Python",
          url: "/docs/backend",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Settings size={16} />
            </div>
          ),
        },
        {
          title: "Frontend",
          description: "HTML CSS JS, React, Vue, Angular",
          url: "/docs/frontend",
          icon: (
            <div className="flex size-full items-center justify-center">
              <TabletSmartphone size={16} />
            </div>
          ),
        },
        {
          title: "Mobile",
          url: "/docs/mobile",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Smartphone size={16} />
            </div>
          ),
        },
        {
          title: "Testing (A/QA)",
          description: "Для тестировщиков",
          url: "/docs/quality-assurance",
          icon: (
            <div className="flex size-full items-center justify-center">
              <FlaskConical size={16} />
            </div>
          ),
        },
        {
          title: "1С",
          url: "/docs/1c",
          icon: (
            <div className="flex size-full items-center justify-center">
              <RussianRuble size={16} />
            </div>
          ),
        },
        {
          title: "Трудоустройство в IT",
          url: "/docs/it-job",
          icon: (
            <div className="flex size-full items-center justify-center">
              <BriefcaseBusiness size={16} />
            </div>
          ),
        },
        {
          title: "Моддинг",
          description: "Minecraft",
          url: "/docs/modding",
          icon: (
            <div className="flex size-full items-center justify-center">
              <Wrench size={16} />
            </div>
          ),
        },
      ]}
      tree={source.getPageTree()}
      {...baseOptions()}
    >
      <SidebarHover />
      {children}
    </DocsLayout>
  );
}
