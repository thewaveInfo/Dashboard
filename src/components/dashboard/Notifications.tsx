import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Bell, Mail, MessageSquare, AlertTriangle, CheckCircle, X, Settings } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: '1',
    title: 'Workflow Completed',
    message: 'Daily data sync workflow has completed successfully.',
    type: 'success',
    timestamp: '2 minutes ago',
    read: false
  },
  {
    id: '2',
    title: 'System Alert',
    message: 'High CPU usage detected on server cluster.',
    type: 'warning',
    timestamp: '1 hour ago',
    read: false
  },
  {
    id: '3',
    title: 'New Integration Available',
    message: 'Slack integration is now available for your workspace.',
    type: 'info',
    timestamp: '3 hours ago',
    read: true
  },
  {
    id: '4',
    title: 'API Rate Limit Warning',
    message: 'You are approaching your API rate limit for this month.',
    type: 'warning',
    timestamp: '1 day ago',
    read: true
  }
];

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [preferences, setPreferences] = useState({
    systemAlerts: true,
    weeklyDigests: false,
    workflowResults: true,
    emailNotifications: true,
    pushNotifications: false,
    slackNotifications: true
  });
  const { toast } = useToast();

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast({
      title: "Notification Deleted",
      description: "Notification has been removed.",
    });
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    toast({
      title: "All Notifications Read",
      description: "All notifications have been marked as read.",
    });
  };

  const updatePreference = (key: keyof typeof preferences, value: boolean) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    toast({
      title: "Preference Updated",
      description: "Notification preference has been updated.",
    });
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'info':
        return <Bell className="w-4 h-4 text-blue-500" />;
    }
  };

  const getNotificationBadge = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'default';
      case 'warning':
        return 'secondary';
      case 'error':
        return 'destructive';
      case 'info':
        return 'outline';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Notifications</h2>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            Mark All Read
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Notification List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Recent Notifications
            {unreadCount > 0 && (
              <Badge variant="default">{unreadCount} unread</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No notifications to display</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`flex items-start space-x-3 p-3 border rounded-lg ${
                  !notification.read ? 'bg-blue-50 dark:bg-blue-950/20' : ''
                }`}
              >
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-sm">{notification.title}</p>
                      <Badge variant={getNotificationBadge(notification.type)} className="text-xs">
                        {notification.type}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                      {!notification.read && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => markAsRead(notification.id)}
                          className="h-6 w-6 p-0"
                        >
                          <CheckCircle className="w-3 h-3" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteNotification(notification.id)}
                        className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">System Alerts</Label>
              <div className="text-xs text-muted-foreground">Critical system notifications</div>
            </div>
            <Switch 
              checked={preferences.systemAlerts}
              onCheckedChange={(checked) => updatePreference('systemAlerts', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Weekly Digests</Label>
              <div className="text-xs text-muted-foreground">Summary of weekly activities</div>
            </div>
            <Switch 
              checked={preferences.weeklyDigests}
              onCheckedChange={(checked) => updatePreference('weeklyDigests', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Workflow Results</Label>
              <div className="text-xs text-muted-foreground">Automated workflow completions</div>
            </div>
            <Switch 
              checked={preferences.workflowResults}
              onCheckedChange={(checked) => updatePreference('workflowResults', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Email Notifications</Label>
              <div className="text-xs text-muted-foreground">Receive notifications via email</div>
            </div>
            <Switch 
              checked={preferences.emailNotifications}
              onCheckedChange={(checked) => updatePreference('emailNotifications', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Push Notifications</Label>
              <div className="text-xs text-muted-foreground">Browser push notifications</div>
            </div>
            <Switch 
              checked={preferences.pushNotifications}
              onCheckedChange={(checked) => updatePreference('pushNotifications', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Slack Notifications</Label>
              <div className="text-xs text-muted-foreground">Send notifications to Slack</div>
            </div>
            <Switch 
              checked={preferences.slackNotifications}
              onCheckedChange={(checked) => updatePreference('slackNotifications', checked)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Notifications;


