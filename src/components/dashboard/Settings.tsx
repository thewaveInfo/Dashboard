import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Save, Shield, Globe, Bell, Palette, Database } from 'lucide-react';

export function Settings() {
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'TheWave InfoTech',
    timezone: 'UTC',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    darkMode: false,
    weeklyEmails: true,
    autoSave: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    ipAllowlist: '192.168.0.0/24',
    sessionTimeout: '8',
    passwordExpiry: '90',
    loginNotifications: true
  });

  const [dataSettings, setDataSettings] = useState({
    dataRetention: '365',
    backupFrequency: 'daily',
    exportFormat: 'json',
    autoBackup: true
  });

  const { toast } = useToast();

  const saveGeneralSettings = () => {
    toast({
      title: "Settings Saved",
      description: "General settings have been updated successfully.",
    });
  };

  const updateSecuritySettings = () => {
    toast({
      title: "Security Updated",
      description: "Security settings have been updated successfully.",
    });
  };

  const saveDataSettings = () => {
    toast({
      title: "Data Settings Saved",
      description: "Data management settings have been updated.",
    });
  };

  const resetToDefaults = () => {
    setGeneralSettings({
      companyName: 'TheWave InfoTech',
      timezone: 'UTC',
      language: 'en',
      dateFormat: 'MM/DD/YYYY',
      darkMode: false,
      weeklyEmails: true,
      autoSave: true
    });
    setSecuritySettings({
      twoFactorAuth: false,
      ipAllowlist: '192.168.0.0/24',
      sessionTimeout: '8',
      passwordExpiry: '90',
      loginNotifications: true
    });
    setDataSettings({
      dataRetention: '365',
      backupFrequency: 'daily',
      exportFormat: 'json',
      autoBackup: true
    });
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to defaults.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Settings</h2>
        <Button variant="outline" onClick={resetToDefaults}>
          Reset to Defaults
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            General Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input 
              id="company" 
              value={generalSettings.companyName}
              onChange={(e) => setGeneralSettings(prev => ({ ...prev, companyName: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Select 
              value={generalSettings.timezone}
              onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, timezone: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UTC">UTC</SelectItem>
                <SelectItem value="EST">Eastern Time</SelectItem>
                <SelectItem value="PST">Pacific Time</SelectItem>
                <SelectItem value="GMT">GMT</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select 
              value={generalSettings.language}
              onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, language: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateFormat">Date Format</Label>
            <Select 
              value={generalSettings.dateFormat}
              onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, dateFormat: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Enable Dark Mode</Label>
            <div>
              <Switch 
                checked={generalSettings.darkMode}
                onCheckedChange={(checked) => setGeneralSettings(prev => ({ ...prev, darkMode: checked }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Weekly Summary Emails</Label>
            <div>
              <Switch 
                checked={generalSettings.weeklyEmails}
                onCheckedChange={(checked) => setGeneralSettings(prev => ({ ...prev, weeklyEmails: checked }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Auto Save</Label>
            <div>
              <Switch 
                checked={generalSettings.autoSave}
                onCheckedChange={(checked) => setGeneralSettings(prev => ({ ...prev, autoSave: checked }))}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <Button onClick={saveGeneralSettings}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="2fa">Two-Factor Authentication</Label>
            <div>
              <Switch 
                checked={securitySettings.twoFactorAuth}
                onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, twoFactorAuth: checked }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ip-allow">IP Allowlist</Label>
            <Input 
              id="ip-allow" 
              value={securitySettings.ipAllowlist}
              onChange={(e) => setSecuritySettings(prev => ({ ...prev, ipAllowlist: e.target.value }))}
              placeholder="192.168.0.0/24" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="session-timeout">Session Timeout (hours)</Label>
            <Select 
              value={securitySettings.sessionTimeout}
              onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4">4 hours</SelectItem>
                <SelectItem value="8">8 hours</SelectItem>
                <SelectItem value="12">12 hours</SelectItem>
                <SelectItem value="24">24 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-expiry">Password Expiry (days)</Label>
            <Select 
              value={securitySettings.passwordExpiry}
              onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, passwordExpiry: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="60">60 days</SelectItem>
                <SelectItem value="90">90 days</SelectItem>
                <SelectItem value="180">180 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Login Notifications</Label>
            <div>
              <Switch 
                checked={securitySettings.loginNotifications}
                onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, loginNotifications: checked }))}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <Button variant="outline" onClick={updateSecuritySettings}>
              <Shield className="w-4 h-4 mr-2" />
              Update Security
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Data Management
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="data-retention">Data Retention (days)</Label>
            <Select 
              value={dataSettings.dataRetention}
              onValueChange={(value) => setDataSettings(prev => ({ ...prev, dataRetention: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="90">90 days</SelectItem>
                <SelectItem value="180">180 days</SelectItem>
                <SelectItem value="365">365 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="backup-frequency">Backup Frequency</Label>
            <Select 
              value={dataSettings.backupFrequency}
              onValueChange={(value) => setDataSettings(prev => ({ ...prev, backupFrequency: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="export-format">Export Format</Label>
            <Select 
              value={dataSettings.exportFormat}
              onValueChange={(value) => setDataSettings(prev => ({ ...prev, exportFormat: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="xlsx">Excel</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Auto Backup</Label>
            <div>
              <Switch 
                checked={dataSettings.autoBackup}
                onCheckedChange={(checked) => setDataSettings(prev => ({ ...prev, autoBackup: checked }))}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <Button onClick={saveDataSettings}>
              <Save className="w-4 h-4 mr-2" />
              Save Data Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Settings;


