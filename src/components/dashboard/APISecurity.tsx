import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Copy, Eye, EyeOff, RefreshCw, Trash2, Shield, Settings, AlertTriangle } from 'lucide-react';

const apiKeys = [
  {
    id: 'key-1',
    name: 'Production API Key',
    key: 'sk-prod-1234567890abcdef',
    status: 'Active',
    lastUsed: '2 hours ago',
    permissions: ['read', 'write']
  },
  {
    id: 'key-2',
    name: 'Development API Key',
    key: 'sk-dev-abcdef1234567890',
    status: 'Active',
    lastUsed: '1 day ago',
    permissions: ['read']
  },
  {
    id: 'key-3',
    name: 'Test API Key',
    key: 'sk-test-7890abcdef123456',
    status: 'Inactive',
    lastUsed: '1 week ago',
    permissions: ['read', 'write']
  }
];

export function APISecurity() {
  const [keys, setKeys] = useState(apiKeys);
  const [showKeys, setShowKeys] = useState<{ [key: string]: boolean }>({});
  const [newKeyName, setNewKeyName] = useState('');
  const [showSecuritySettings, setShowSecuritySettings] = useState(false);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    ipWhitelist: false,
    rateLimiting: true,
    sessionTimeout: '24',
    maxLoginAttempts: '5'
  });
  const { toast } = useToast();

  const toggleKeyVisibility = (keyId: string) => {
    setShowKeys(prev => ({
      ...prev,
      [keyId]: !prev[keyId]
    }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to Clipboard",
      description: "API key has been copied to your clipboard.",
    });
  };

  const regenerateKey = (keyId: string) => {
    const newKey = `sk-${Math.random().toString(36).substring(2, 15)}`;
    setKeys(prev => 
      prev.map(key => 
        key.id === keyId 
          ? { ...key, key: newKey, lastUsed: 'Just now' }
          : key
      )
    );
    toast({
      title: "Key Regenerated",
      description: "API key has been regenerated successfully.",
    });
  };

  const deleteKey = (keyId: string) => {
    setKeys(prev => prev.filter(key => key.id !== keyId));
    toast({
      title: "Key Deleted",
      description: "API key has been deleted successfully.",
    });
  };

  const createNewKey = () => {
    if (!newKeyName.trim()) {
      toast({
        title: "Missing Key Name",
        description: "Please enter a name for the API key.",
        variant: "destructive"
      });
      return;
    }
    
    const newKey = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: `sk-${Math.random().toString(36).substring(2, 15)}`,
      status: 'Active' as const,
      lastUsed: 'Never',
      permissions: ['read', 'write'] as string[]
    };
    
    setKeys(prev => [newKey, ...prev]);
    setNewKeyName('');
    toast({
      title: "API Key Created",
      description: "New API key has been created successfully.",
    });
  };

  const updateSecuritySettings = () => {
    toast({
      title: "Security Settings Updated",
      description: "Your security settings have been updated successfully.",
    });
    setShowSecuritySettings(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">API & Security</h2>
        <Button onClick={() => setShowSecuritySettings(true)}>
          <Shield className="w-4 h-4 mr-2" />
          Security Settings
        </Button>
      </div>

      {/* Security Settings Modal */}
      {showSecuritySettings && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Require 2FA for all users</p>
                </div>
                <Switch 
                  checked={securitySettings.twoFactorAuth}
                  onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, twoFactorAuth: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">IP Whitelist</Label>
                  <p className="text-sm text-muted-foreground">Restrict access to specific IP addresses</p>
                </div>
                <Switch 
                  checked={securitySettings.ipWhitelist}
                  onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, ipWhitelist: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Rate Limiting</Label>
                  <p className="text-sm text-muted-foreground">Limit API requests per minute</p>
                </div>
                <Switch 
                  checked={securitySettings.rateLimiting}
                  onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, rateLimiting: checked }))}
                />
              </div>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">Session Timeout (hours)</Label>
                <Select 
                  value={securitySettings.sessionTimeout}
                  onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 hour</SelectItem>
                    <SelectItem value="8">8 hours</SelectItem>
                    <SelectItem value="24">24 hours</SelectItem>
                    <SelectItem value="168">1 week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                <Select 
                  value={securitySettings.maxLoginAttempts}
                  onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, maxLoginAttempts: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 attempts</SelectItem>
                    <SelectItem value="5">5 attempts</SelectItem>
                    <SelectItem value="10">10 attempts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button onClick={updateSecuritySettings}>
                Update Security Settings
              </Button>
              <Button variant="outline" onClick={() => setShowSecuritySettings(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Create New Key */}
          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <Input
              placeholder="Enter API key name"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              className="flex-1"
            />
            <Button onClick={createNewKey} disabled={!newKeyName.trim()}>
              Create Key
            </Button>
          </div>

          {/* API Keys List */}
          {keys.map((apiKey) => (
            <div key={apiKey.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{apiKey.name}</div>
                  <div className="text-sm text-muted-foreground">
                    Last used: {apiKey.lastUsed}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={apiKey.status === 'Active' ? 'default' : 'secondary'}>
                    {apiKey.status}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleKeyVisibility(apiKey.id)}
                  >
                    {showKeys[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Input
                  value={showKeys[apiKey.id] ? apiKey.key : '••••••••••••••••••••••••'}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(apiKey.key)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => regenerateKey(apiKey.id)}
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteKey(apiKey.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Permissions:</span>
                {apiKey.permissions.map((permission) => (
                  <Badge key={permission} variant="outline" className="text-xs">
                    {permission}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Two-Factor Authentication</Label>
              <div className="text-sm text-muted-foreground">Add an extra layer of security</div>
            </div>
            <Switch />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">IP Whitelist</Label>
              <div className="text-sm text-muted-foreground">Restrict access to specific IP addresses</div>
            </div>
            <Switch />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Rate Limiting</Label>
              <div className="text-sm text-muted-foreground">Limit API requests per minute</div>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>API key "Production" used</span>
            <span className="text-muted-foreground">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>New API key created</span>
            <span className="text-muted-foreground">1 day ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>API key "Test" deactivated</span>
            <span className="text-muted-foreground">1 week ago</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default APISecurity;
