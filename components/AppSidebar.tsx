import React from "react";
import { Calendar, Home, Inbox, Search, Settings , LayoutGrid, ChartNoAxesGantt} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader
} from "@/components/ui/sidebar"
import { AppTrigger } from "./AppTrigger";

const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]

const below =[
    {
    title: "Projects",
    url: "#",
    icon: Home,
  },
  {
    title: "Team",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Meetings",
    url: "#",
    icon: Calendar,
  },

]

const AppSidebar = () => {
  return (
    <div>
      <Sidebar >
      <SidebarContent>
        <SidebarGroup>
            <SidebarHeader><AppTrigger></AppTrigger></SidebarHeader>
          <SidebarGroupLabel className="gap-2">Application <LayoutGrid /></SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="gap-2">Projects <ChartNoAxesGantt /></SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {below.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    </div>
  );
};

export default AppSidebar;
