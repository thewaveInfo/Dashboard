import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Link, Settings, CheckCircle, AlertCircle } from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  description: string;
  status: 'Connected' | 'Disconnected' | 'Error';
  icon: string;
  lastSync: string;
  category: string;
}

const integrations: Integration[] = [
  {
    id: 'salesforce',
    name: 'Salesforce CRM',
    description: 'Sync customer data and sales information',
    status: 'Connected',
    icon: '🟢',
    lastSync: '2 minutes ago',
    category: 'CRM'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send notifications and alerts to channels',
    status: 'Connected',
    icon: '🟢',
    lastSync: '1 hour ago',
    category: 'Communication'
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Import website traffic and conversion data',
    status: 'Disconnected',
    icon: '🔴',
    lastSync: 'Never',
    category: 'Analytics'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Automate workflows and data transfers',
    status: 'Connected',
    icon: '🟢',
    lastSync: '5 minutes ago',
    category: 'Automation'
  }
];

const availableIntegrations: Integration[] = [
  {
    id: 'microsoft-teams',
    name: 'Microsoft Teams',
    description: 'Team collaboration and notifications',
    status: 'Disconnected',
    icon: '🔴',
    lastSync: 'Never',
    category: 'Communication'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Marketing and sales automation',
    status: 'Disconnected',
    icon: '🔴',
    lastSync: 'Never',
    category: 'CRM'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing and analytics',
    status: 'Disconnected',
    icon: '🔴',
    lastSync: 'Never',
    category: 'Payment'
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing and automation',
    status: 'Disconnected',
    icon: '🔴',
    lastSync: 'Never',
    category: 'Marketing'
  }
];

export function Integrations() {
  const [integrationsList, setIntegrationsList] = useState(integrations);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newIntegration, setNewIntegration] = useState({
    name: '',
    description: '',
    category: 'Communication',
    apiKey: '',
    webhookUrl: ''
  });
  const { toast } = useToast();

  const toggleIntegration = (id: string) => {
    setIntegrationsList(prev => 
      prev.map(integration => 
        integration.id === id 
          ? {
              ...integration,
              status: integration.status === 'Connected' ? 'Disconnected' : 'Connected',
              icon: integration.status === 'Connected' ? '🔴' : '🟢',
              lastSync: integration.status === 'Connected' ? 'Never' : 'Just now'
            }
          : integration
      )
    );
    
    toast({
      title: "Integration Updated",
      description: "Integration status has been updated.",
    });
  };

  const addNewIntegration = () => {
    if (!newIntegration.name || !newIntegration.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in the integration name and description.",
        variant: "destructive"
      });
      return;
    }

    const integration: Integration = {
      id: newIntegration.name.toLowerCase().replace(/\s+/g, '-'),
      name: newIntegration.name,
      description: newIntegration.description,
      status: 'Connected',
      icon: '🟢',
      lastSync: 'Just now',
      category: newIntegration.category
    };

    setIntegrationsList(prev => [integration, ...prev]);
    setNewIntegration({ name: '', description: '', category: 'Communication', apiKey: '', webhookUrl: '' });
    setShowAddForm(false);
    
    toast({
      title: "Integration Added",
      description: `${integration.name} has been connected successfully.`,
    });
  };

  const connectIntegration = (integration: Integration) => {
    const updatedIntegration = { ...integration, status: 'Connected' as const, icon: '🟢', lastSync: 'Just now' };
    setIntegrationsList(prev => [updatedIntegration, ...prev]);
    
    toast({
      title: "Integration Connected",
      description: `${integration.name} has been connected successfully.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Integrations</h2>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Integration
        </Button>
      </div>

      {/* Add New Integration Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Integration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Integration Name</Label>
                <Input 
                  id="name"
                  placeholder="Enter integration name"
                  value={newIntegration.name}
                  onChange={(e) => setNewIntegration(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={newIntegration.category}
                  onValueChange={(value) => setNewIntegration(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Communication">Communication</SelectItem>
                    <SelectItem value="CRM">CRM</SelectItem>
                    <SelectItem value="Analytics">Analytics</SelectItem>
                    <SelectItem value="Payment">Payment</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Automation">Automation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input 
                  id="description"
                  placeholder="Describe what this integration does"
                  value={newIntegration.description}
                  onChange={(e) => setNewIntegration(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apiKey">API Key (Optional)</Label>
                <Input 
                  id="apiKey"
                  type="password"
                  placeholder="Enter API key if required"
                  value={newIntegration.apiKey}
                  onChange={(e) => setNewIntegration(prev => ({ ...prev, apiKey: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="webhookUrl">Webhook URL (Optional)</Label>
                <Input 
                  id="webhookUrl"
                  placeholder="Enter webhook URL if required"
                  value={newIntegration.webhookUrl}
                  onChange={(e) => setNewIntegration(prev => ({ ...prev, webhookUrl: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={addNewIntegration} disabled={!newIntegration.name || !newIntegration.description}>
                Add Integration
              </Button>
              <Button variant="outline" onClick={() => {
                setShowAddForm(false);
                setNewIntegration({ name: '', description: '', category: 'Communication', apiKey: '', webhookUrl: '' });
              }}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Connected Services</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {integrationsList.map((integration) => (
            <div key={integration.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">{integration.icon}</div>
                <div>
                  <div className="font-medium">{integration.name}</div>
                  <div className="text-sm text-muted-foreground">{integration.description}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Last sync: {integration.lastSync}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant={integration.status === 'Connected' ? 'default' : 'secondary'}>
                  {integration.status}
                </Badge>
                <div className="flex items-center space-x-2">
                  <Label htmlFor={`toggle-${integration.id}`} className="text-sm">
                    {integration.status === 'Connected' ? 'Active' : 'Inactive'}
                  </Label>
                  <Switch
                    id={`toggle-${integration.id}`}
                    checked={integration.status === 'Connected'}
                    onCheckedChange={() => toggleIntegration(integration.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Integrations</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {availableIntegrations.map((integration) => (
            <div key={integration.id} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">{integration.name}</div>
                <Badge variant="outline">{integration.category}</Badge>
              </div>
              <div className="text-sm text-muted-foreground mb-3">{integration.description}</div>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => connectIntegration(integration)}
              >
                <Link className="w-3 h-3 mr-1" />
                Connect
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default Integrations;
