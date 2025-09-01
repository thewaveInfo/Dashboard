import React, { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { PredictiveAnalytics } from '@/components/dashboard/PredictiveAnalytics';
import { MarketIntelligence } from '@/components/dashboard/MarketIntelligence';
import { CustomReports } from '@/components/dashboard/CustomReports';
import { ScenarioSimulation } from '@/components/dashboard/ScenarioSimulation';
import { OverviewDashboard } from '@/components/dashboard/OverviewDashboard';
import { DataSourcesManager } from '@/components/dashboard/DataSourcesManager';
import { AIModelsManager } from '@/components/dashboard/AIModelsManager';
import { Settings } from '@/components/dashboard/Settings';
import { Profile } from '@/components/dashboard/Profile';
import { Workflows } from '@/components/dashboard/Workflows';
import { SystemHealth } from '@/components/dashboard/SystemHealth';
import { Notifications } from '@/components/dashboard/Notifications';
import { TeamManagement } from '@/components/dashboard/TeamManagement';
import { Integrations } from '@/components/dashboard/Integrations';
import { APISecurity } from '@/components/dashboard/APISecurity';
import { ExportData } from '@/components/dashboard/ExportData';
import { ImportData } from '@/components/dashboard/ImportData';
import { Billing } from '@/components/dashboard/Billing';
import { HelpSupport } from '@/components/dashboard/HelpSupport';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('overview');

  const renderActiveView = () => {
    switch (activeView) {
      case 'overview':
        return <OverviewDashboard />;
      case 'analytics':
        return <PredictiveAnalytics />;
      case 'intelligence':
        return <MarketIntelligence />;
      case 'reports':
        return <CustomReports />;
      case 'simulation':
        return <ScenarioSimulation />;
      case 'data-sources':
        return <DataSourcesManager />;
      case 'ai-models':
        return <AIModelsManager />;
      case 'workflows':
        return <Workflows />;
      case 'monitoring':
        return <SystemHealth />;
      case 'notifications':
        return <Notifications />;
      case 'team':
        return <TeamManagement />;
      case 'integrations':
        return <Integrations />;
      case 'api-keys':
        return <APISecurity />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile />;
      case 'export':
        return <ExportData />;
      case 'import':
        return <ImportData />;
      case 'billing':
        return <Billing />;
      case 'help':
        return <HelpSupport />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full gradient-dashboard">
          <AppSidebar activeView={activeView} onViewChange={setActiveView} />
          <div className="flex-1 flex flex-col">
            <DashboardHeader />
            <main className="flex-1 p-6 overflow-auto">
              <div className="dashboard-enter">
                {renderActiveView()}
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
};

export default Dashboard;