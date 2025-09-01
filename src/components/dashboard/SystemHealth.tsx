import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { RefreshCw, AlertTriangle, CheckCircle, Activity, TrendingUp, TrendingDown } from 'lucide-react';

interface Service {
  name: string;
  status: 'Healthy' | 'Degraded' | 'Down';
  latencyMs: number;
  uptime: string;
  lastCheck: string;
}

const initialServices: Service[] = [
  { name: 'API Gateway', status: 'Healthy', latencyMs: 123, uptime: '99.9%', lastCheck: '2 minutes ago' },
  { name: 'Model Inference', status: 'Degraded', latencyMs: 412, uptime: '98.5%', lastCheck: '1 minute ago' },
  { name: 'PostgreSQL', status: 'Healthy', latencyMs: 8, uptime: '99.9%', lastCheck: '30 seconds ago' },
  { name: 'Message Queue', status: 'Healthy', latencyMs: 15, uptime: '99.8%', lastCheck: '1 minute ago' },
  { name: 'Redis Cache', status: 'Healthy', latencyMs: 2, uptime: '99.9%', lastCheck: '45 seconds ago' },
  { name: 'File Storage', status: 'Down', latencyMs: 0, uptime: '95.2%', lastCheck: '5 minutes ago' },
];

export function SystemHealth() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 45,
    memory: 67,
    disk: 23,
    network: 12
  });
  const { toast } = useToast();

  const refreshHealth = () => {
    setIsRefreshing(true);
    
    // Simulate health check
    setTimeout(() => {
      setServices(prev => 
        prev.map(service => ({
          ...service,
          latencyMs: Math.floor(Math.random() * 500) + 1,
          lastCheck: 'Just now',
          status: Math.random() > 0.8 ? 'Degraded' : 'Healthy'
        }))
      );
      
      setSystemMetrics({
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 100),
        disk: Math.floor(Math.random() * 100),
        network: Math.floor(Math.random() * 100)
      });
      
      setIsRefreshing(false);
      toast({
        title: "Health Check Complete",
        description: "System health has been refreshed.",
      });
    }, 2000);
  };

  const restartService = (serviceName: string) => {
    toast({
      title: "Service Restart",
      description: `${serviceName} restart initiated. This may take a few minutes.`,
    });
    
    // Simulate service restart
    setTimeout(() => {
      setServices(prev => 
        prev.map(service => 
          service.name === serviceName 
            ? { ...service, status: 'Healthy', lastCheck: 'Just now' }
            : service
        )
      );
      toast({
        title: "Service Restarted",
        description: `${serviceName} is now back online.`,
      });
    }, 3000);
  };

  const getStatusIcon = (status: Service['status']) => {
    switch (status) {
      case 'Healthy':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'Degraded':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'Down':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: Service['status']) => {
    switch (status) {
      case 'Healthy':
        return 'default';
      case 'Degraded':
        return 'secondary';
      case 'Down':
        return 'destructive';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">System Health</h2>
        <Button onClick={refreshHealth} disabled={isRefreshing}>
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Checking...' : 'Refresh Health'}
        </Button>
      </div>

      {/* System Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>System Metrics</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <div className="text-sm text-muted-foreground">CPU Usage</div>
              <div className="text-2xl font-bold">{systemMetrics.cpu}%</div>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500" />
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <div className="text-sm text-muted-foreground">Memory Usage</div>
              <div className="text-2xl font-bold">{systemMetrics.memory}%</div>
            </div>
            <TrendingDown className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <div className="text-sm text-muted-foreground">Disk Usage</div>
              <div className="text-2xl font-bold">{systemMetrics.disk}%</div>
            </div>
            <Activity className="w-8 h-8 text-orange-500" />
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <div className="text-sm text-muted-foreground">Network</div>
              <div className="text-2xl font-bold">{systemMetrics.network}%</div>
            </div>
            <Activity className="w-8 h-8 text-purple-500" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.name} className="flex items-center justify-between rounded-md border p-4">
              <div className="flex items-center space-x-3">
                {getStatusIcon(service.status)}
                <div>
                  <div className="font-medium">{service.name}</div>
                  <div className="text-xs text-muted-foreground">
                    Latency: {service.latencyMs} ms • Uptime: {service.uptime}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last check: {service.lastCheck}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={getStatusColor(service.status)}>{service.status}</Badge>
                {service.status === 'Down' && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => restartService(service.name)}
                  >
                    Restart
                  </Button>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uptime (Last 24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-24 rounded-md bg-muted flex items-center justify-center text-sm text-muted-foreground">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">99.7%</div>
              <div>Overall System Uptime</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default SystemHealth;


