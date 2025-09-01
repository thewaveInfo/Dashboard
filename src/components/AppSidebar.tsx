import React from 'react';
import { 
  Home, 
  TrendingUp, 
  Brain, 
  FileText, 
  Settings, 
  User, 
  LogOut,
  BarChart3,
  Target,
  Zap,
  Database,
  Cpu,
  Bell,
  Link,
  Users,
  Shield,
  HelpCircle,
  CreditCard,
  Download,
  Upload,
  Activity,
  Workflow
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface AppSidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const mainNavItems = [
  { id: 'overview', title: 'Overview', icon: Home },
  { id: 'analytics', title: 'Predictive Analytics', icon: TrendingUp },
  { id: 'intelligence', title: 'Market Intelligence', icon: Brain },
  { id: 'reports', title: 'Custom Reports', icon: FileText },
  { id: 'simulation', title: 'Scenario Simulation', icon: Target },
];

const dataManagementItems = [
  { id: 'data-sources', title: 'Data Sources', icon: Database },
  { id: 'ai-models', title: 'AI Models', icon: Cpu },
  { id: 'workflows', title: 'Workflows', icon: Workflow },
  { id: 'monitoring', title: 'System Health', icon: Activity },
];

const collaborationItems = [
  { id: 'notifications', title: 'Notifications', icon: Bell },
  { id: 'team', title: 'Team Management', icon: Users },
  { id: 'integrations', title: 'Integrations', icon: Link },
  { id: 'api-keys', title: 'API & Security', icon: Shield },
];

const utilityItems = [
  { id: 'export', title: 'Export Data', icon: Download },
  { id: 'import', title: 'Import Data', icon: Upload },
  { id: 'billing', title: 'Billing', icon: CreditCard },
  { id: 'help', title: 'Help & Support', icon: HelpCircle },
];

const secondaryNavItems = [
  { id: 'settings', title: 'Settings', icon: Settings },
  { id: 'profile', title: 'Profile', icon: User },
];

export function AppSidebar({ activeView, onViewChange }: AppSidebarProps) {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isDarkMode } = useTheme();

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    navigate('/');
  };

  const renderNavItem = (item: typeof mainNavItems[0]) => (
    <SidebarMenuItem key={item.id}>
      <SidebarMenuButton 
        onClick={() => onViewChange(item.id)}
        className={`
          w-full justify-start transition-all duration-200
          ${activeView === item.id 
            ? 'bg-primary text-primary-foreground shadow-md' 
            : 'hover:bg-secondary hover:text-secondary-foreground'
          }
        `}
      >
        <item.icon className={`w-4 h-4 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
        {!collapsed && <span className="font-medium">{item.title}</span>}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );

  return (
    <Sidebar className={`${collapsed ? 'w-16' : 'w-64'} border-r-0 bg-background/95 backdrop-blur-md`}>
      <div className="p-4 border-b border-border/50">
        {!collapsed ? (
          <div className="flex items-center space-x-3">
            <img 
              src={isDarkMode ? "/images/logo white.svg" : "/images/logothewave.svg"} 
              alt="TheWaveInfoTech Logo" 
              className="h-12 w-auto"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <img 
              src={isDarkMode ? "/images/logo white.svg" : "/images/logothewave.svg"} 
              alt="TheWaveInfoTech Logo" 
              className="h-10 w-auto"
            />
          </div>
        )}
      </div>

      <SidebarContent className="px-3 py-4 space-y-6">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'sr-only' : ''}>
            Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {mainNavItems.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Data & AI Management */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'sr-only' : ''}>
            Data & AI
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {dataManagementItems.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Collaboration */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'sr-only' : ''}>
            Collaboration
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {collaborationItems.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Utilities */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'sr-only' : ''}>
            Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {utilityItems.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Account */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? 'sr-only' : ''}>
            Account
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {secondaryNavItems.map(renderNavItem)}
              
              <SidebarMenuItem>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className={`
                    w-full justify-start text-destructive hover:text-destructive-foreground 
                    hover:bg-destructive/10 transition-all duration-200
                    ${collapsed ? 'px-2' : 'px-3'}
                  `}
                >
                  <LogOut className={`w-4 h-4 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
                  {!collapsed && <span>Logout</span>}
                </Button>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <div className="p-3 mt-auto border-t border-border/50">
        <SidebarTrigger className="w-full" />
      </div>
    </Sidebar>
  );
}