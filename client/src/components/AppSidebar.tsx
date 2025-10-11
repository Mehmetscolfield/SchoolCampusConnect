import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Home, BookOpen, Trophy, MessageSquare, Award, Shield, Settings, Flame } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { title: "Home", icon: Home, url: "/" },
  { title: "Study Corner", icon: BookOpen, url: "/category/study" },
  { title: "Sports", icon: Trophy, url: "/category/sports" },
  { title: "Chat", icon: MessageSquare, url: "/chat", badge: 3 },
  { title: "Leaderboards", icon: Award, url: "/leaderboards" },
];

const moderatorItems = [
  { title: "Moderation Queue", icon: Shield, url: "/moderation", badge: 5 },
];

export function AppSidebar() {
  const isModerator = true;

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Flame className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-foreground">GIS Forum</h2>
            <p className="text-xs text-muted-foreground">Galaxy International</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-testid={`menu-item-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge variant="default" className="ml-auto h-5 w-5 p-0 flex items-center justify-center text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isModerator && (
          <SidebarGroup>
            <SidebarGroupLabel>Moderation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {moderatorItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild data-testid={`menu-item-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <a href={item.url} className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge variant="destructive" className="ml-auto h-5 w-5 p-0 flex items-center justify-center text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover-elevate cursor-pointer">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-primary/20 text-primary">SC</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-foreground">Sarah Chen</p>
            <p className="text-xs text-muted-foreground">245 merit points</p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
