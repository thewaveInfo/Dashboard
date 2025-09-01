import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Database, Plus, RefreshCw, CheckCircle, AlertCircle, Clock, Settings } from 'lucide-react';

const dataSources = [
  {
    id: 1,
    name: 'PostgreSQL - Sales DB',
    type: 'Database',
    status: 'Connected',
    lastSync: '2 minutes ago',
    records: '1.2M',
    health: 'healthy',
    config: { host: 'sales-db.company.com', port: 5432 }
  },
  {
    id: 2,
    name: 'Salesforce CRM',
    type: 'API',
    status: 'Connected',
    lastSync: '5 minutes ago',
    records: '450K',
    health: 'healthy',
    config: { endpoint: 'https://api.salesforce.com' }
  },
  {
    id: 3,
    name: 'Google Analytics',
    type: 'Web Analytics',
    status: 'Syncing',
    lastSync: '1 hour ago',
    records: '2.8M',
    health: 'warning',
    config: { propertyId: 'GA4-123456789' }
  },
  {
    id: 4,
    name: 'AWS S3 - Data Lake',
    type: 'Cloud Storage',
    status: 'Error',
    lastSync: '6 hours ago',
    records: '5.2M',
    health: 'error',
    config: { bucket: 'company-data-lake', region: 'us-east-1' }
  }
];

export function DataSourcesManager() {
  const [sources, setSources] = useState(dataSources);
  const [isAddingSource, setIsAddingSource] = useState(false);

  const handleRefresh = (sourceId) => {
    setSources(prev => prev.map(source => 
      source.id === sourceId 
        ? { ...source, status: 'Syncing', lastSync: 'Just now' }
        : source
    ));
    
    setTimeout(() => {
      setSources(prev => prev.map(source => 
        source.id === sourceId 
          ? { ...source, status: 'Connected', health: 'healthy' }
          : source
      ));
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Connected': return 'default';
      case 'Syncing': return 'secondary';
      case 'Error': return 'destructive';
      default: return 'secondary';
    }
  };

  const getHealthIcon = (health) => {
    switch (health) {
      case 'healthy': return <CheckCircle className="w-4 h-4 text-success" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-destructive" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Data Sources</h1>
          <p className="text-muted-foreground">Manage your data connections and integrations</p>
        </div>
        
        <Button 
          variant="dashboard" 
          onClick={() => setIsAddingSource(true)}
          className="shadow-elegant"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Data Source
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-0">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{sources.length}</div>
            <div className="text-sm text-muted-foreground">Total Sources</div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-0">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {sources.filter(s => s.status === 'Connected').length}
            </div>
            <div className="text-sm text-muted-foreground">Connected</div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-0">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">
              {sources.filter(s => s.health === 'warning').length}
            </div>
            <div className="text-sm text-muted-foreground">Warnings</div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-0">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">
              {sources.reduce((sum, s) => sum + parseFloat(s.records.replace(/[KM]/, '')), 0).toFixed(1)}M
            </div>
            <div className="text-sm text-muted-foreground">Total Records</div>
          </CardContent>
        </Card>
      </div>

      {/* Data Sources List */}
      <div className="space-y-4">
        {sources.map((source) => (
          <Card key={source.id} className="glass-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Database className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{source.name}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <Badge variant="outline">{source.type}</Badge>
                      <Badge variant={getStatusColor(source.status)}>{source.status}</Badge>
                      {getHealthIcon(source.health)}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRefresh(source.id)}
                    disabled={source.status === 'Syncing'}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${source.status === 'Syncing' ? 'animate-spin' : ''}`} />
                    Sync
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">Last Sync:</span>
                  <p>{source.lastSync}</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Records:</span>
                  <p>{source.records}</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Configuration:</span>
                  <p className="text-xs">{Object.entries(source.config)[0][1]}</p>
                </div>
              </div>

              {source.health !== 'healthy' && (
                <div className="mt-4 p-3 glass-panel rounded-lg">
                  <div className="flex items-center space-x-2">
                    {getHealthIcon(source.health)}
                    <span className="text-sm font-medium">
                      {source.health === 'warning' ? 'Attention Required' : 'Connection Error'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {source.health === 'warning' 
                      ? 'Sync delays detected. Check data source availability.'
                      : 'Unable to establish connection. Verify credentials and network settings.'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Source Modal Placeholder */}
      {isAddingSource && (
        <Card className="glass-card border-0 mt-6">
          <CardHeader>
            <CardTitle>Add New Data Source</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sourceName">Source Name</Label>
                <Input id="sourceName" placeholder="My Data Source" className="glass-panel" />
              </div>
              <div>
                <Label htmlFor="sourceType">Type</Label>
                <Input id="sourceType" placeholder="Database, API, File..." className="glass-panel" />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch id="autoSync" />
              <Label htmlFor="autoSync">Enable automatic synchronization</Label>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="dashboard">Connect Source</Button>
              <Button variant="outline" onClick={() => setIsAddingSource(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}