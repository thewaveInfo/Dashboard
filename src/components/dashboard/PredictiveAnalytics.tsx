import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, BarChart3, Activity, Zap, RefreshCw } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const forecastData = [
  { period: 'Q1 2024', actual: 12000, predicted: 12500, confidence: 85 },
  { period: 'Q2 2024', actual: 15000, predicted: 15200, confidence: 88 },
  { period: 'Q3 2024', actual: 18000, predicted: 17800, confidence: 92 },
  { period: 'Q4 2024', actual: null, predicted: 22000, confidence: 89 },
  { period: 'Q1 2025', actual: null, predicted: 25000, confidence: 82 },
  { period: 'Q2 2025', actual: null, predicted: 28000, confidence: 78 },
];

const monthlyTrendData = [
  { month: 'Jan', revenue: 8000, customers: 120, engagement: 65 },
  { month: 'Feb', revenue: 9500, customers: 145, engagement: 68 },
  { month: 'Mar', revenue: 11000, customers: 165, engagement: 72 },
  { month: 'Apr', revenue: 12500, customers: 180, engagement: 75 },
  { month: 'May', revenue: 14000, customers: 210, engagement: 78 },
  { month: 'Jun', revenue: 15500, customers: 235, engagement: 82 },
];

const modelAccuracy = [
  { model: 'Revenue Forecasting', accuracy: 94.2, status: 'Excellent' },
  { model: 'Customer Behavior', accuracy: 87.8, status: 'Good' },
  { model: 'Market Trends', accuracy: 91.5, status: 'Excellent' },
  { model: 'Risk Assessment', accuracy: 89.3, status: 'Good' },
];

export function PredictiveAnalytics() {
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [timeframe, setTimeframe] = useState('quarterly');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Predictive Analytics Engine</h1>
          <p className="text-muted-foreground">Advanced AI-powered forecasting and trend prediction</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedMetric} onValueChange={setSelectedMetric}>
            <SelectTrigger className="w-40 glass-panel">
              <SelectValue placeholder="Select metric" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="customers">Customers</SelectItem>
              <SelectItem value="engagement">Engagement</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-32 glass-panel">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="glass-panel"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Main Forecast Chart */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary" />
            Forecast vs Actual Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="period" stroke="#9D9D9D" />
              <YAxis stroke="#9D9D9D" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--dashboard-glass))',
                  border: '1px solid hsl(var(--dashboard-glass-border))',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stroke="#79B4B7" 
                fill="#79B4B7"
                fillOpacity={0.3}
                strokeWidth={3}
                name="Predicted"
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#F8F0DF" 
                strokeWidth={2}
                dot={{ fill: '#F8F0DF', strokeWidth: 2 }}
                name="Actual"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary" />
              Monthly Performance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTrendData}>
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
                <Bar dataKey={selectedMetric} fill="#79B4B7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Model Accuracy */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary" />
              AI Model Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {modelAccuracy.map((model, index) => (
                <div key={index} className="glass-panel p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{model.model}</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      model.status === 'Excellent' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-info/10 text-info'
                    }`}>
                      {model.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-secondary/50 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${model.accuracy}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{model.accuracy}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights and Recommendations */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2 text-primary" />
            AI-Powered Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-lg">
              <h4 className="font-medium text-success mb-2">Growth Opportunity</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Q4 projections show 35% growth potential based on current trajectory and seasonal patterns.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                View Details
              </Button>
            </div>
            
            <div className="glass-panel p-4 rounded-lg">
              <h4 className="font-medium text-info mb-2">Optimization Alert</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Customer acquisition efficiency can be improved by 12% with targeted campaign adjustments.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Optimize Now
              </Button>
            </div>
            
            <div className="glass-panel p-4 rounded-lg">
              <h4 className="font-medium text-warning mb-2">Risk Assessment</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Market volatility detected. Consider diversification strategies for stable growth.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Risk Analysis
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}