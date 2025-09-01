import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart3, Target } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const trendData = [
  { month: 'Jan', value: 4000, prediction: 4200 },
  { month: 'Feb', value: 3000, prediction: 3100 },
  { month: 'Mar', value: 5000, prediction: 5300 },
  { month: 'Apr', value: 4500, prediction: 4800 },
  { month: 'May', value: 6000, prediction: 6200 },
  { month: 'Jun', value: 5500, prediction: 5900 },
];

const marketShareData = [
  { name: 'Our Company', value: 35, color: '#79B4B7' },
  { name: 'Competitor A', value: 28, color: '#F8F0DF' },
  { name: 'Competitor B', value: 20, color: '#9D9D9D' },
  { name: 'Others', value: 17, color: '#E5E7EB' },
];

const recentAnalytics = [
  { title: 'Revenue Growth', value: '+12.5%', trend: 'up', icon: DollarSign },
  { title: 'Customer Acquisition', value: '+8.3%', trend: 'up', icon: Users },
  { title: 'Market Share', value: '34.2%', trend: 'up', icon: Target },
  { title: 'Conversion Rate', value: '-2.1%', trend: 'down', icon: BarChart3 },
];

export function OverviewDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">AI-powered predictive analytics and market intelligence at a glance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recentAnalytics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="glass-card border-0 chart-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl font-bold mt-2">{metric.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${
                    metric.trend === 'up' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-destructive/10 text-destructive'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center mt-4">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-success mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-destructive mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.trend === 'up' ? 'text-success' : 'text-destructive'
                  }`}>
                    {metric.trend === 'up' ? 'Increasing' : 'Decreasing'}
                  </span>
                  <span className="text-sm text-muted-foreground ml-1">this month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Forecast */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Predictive Trend Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9D9D9D" />
                <YAxis stroke="#9D9D9D" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--dashboard-glass))',
                    border: '1px solid hsl(var(--dashboard-glass-border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#79B4B7" 
                  strokeWidth={3}
                  dot={{ fill: '#79B4B7', strokeWidth: 2 }}
                  name="Actual"
                />
                <Line 
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="#9D9D9D" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#9D9D9D', strokeWidth: 2 }}
                  name="Predicted"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Market Share */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-primary" />
              Market Share Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={marketShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {marketShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--dashboard-glass))',
                    border: '1px solid hsl(var(--dashboard-glass-border))',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {marketShareData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Insights */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle>AI-Generated Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-4 glass-panel rounded-lg">
              <div className="w-2 h-2 bg-success rounded-full mt-2 animate-pulse-slow" />
              <div>
                <h4 className="font-medium text-success">Positive Trend Detected</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Customer acquisition rate has increased by 8.3% over the last month, suggesting strong market response to recent campaigns.
                </p>
                <span className="text-xs text-muted-foreground">2 minutes ago</span>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 glass-panel rounded-lg">
              <div className="w-2 h-2 bg-info rounded-full mt-2 animate-pulse-slow" />
              <div>
                <h4 className="font-medium text-info">Market Opportunity</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Predictive models indicate a 15% growth opportunity in Q4 based on historical patterns and market conditions.
                </p>
                <span className="text-xs text-muted-foreground">5 minutes ago</span>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 glass-panel rounded-lg">
              <div className="w-2 h-2 bg-warning rounded-full mt-2 animate-pulse-slow" />
              <div>
                <h4 className="font-medium text-warning">Attention Required</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Conversion rates have slightly decreased. Consider reviewing current funnel optimization strategies.
                </p>
                <span className="text-xs text-muted-foreground">12 minutes ago</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}