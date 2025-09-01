import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Cpu, Play, Pause, Settings, TrendingUp, Brain, Target, BarChart3, Plus } from 'lucide-react';

const aiModels = [
  {
    id: 1,
    name: 'Revenue Forecasting Model',
    type: 'Time Series',
    status: 'Active',
    accuracy: 94.2,
    lastTrained: '2 days ago',
    predictions: 15420,
    category: 'forecasting',
    description: 'Predicts quarterly revenue based on historical data and market trends'
  },
  {
    id: 2,
    name: 'Customer Behavior Analysis',
    type: 'Classification',
    status: 'Training',
    accuracy: 87.8,
    lastTrained: '6 hours ago',
    predictions: 8930,
    category: 'behavior',
    description: 'Analyzes customer behavior patterns and predicts churn probability'
  },
  {
    id: 3,
    name: 'Market Trend Detector',
    type: 'Anomaly Detection',
    status: 'Active',
    accuracy: 91.5,
    lastTrained: '1 week ago',
    predictions: 12750,
    category: 'market',
    description: 'Detects emerging market trends and opportunities using sentiment analysis'
  },
  {
    id: 4,
    name: 'Risk Assessment Engine',
    type: 'Regression',
    status: 'Paused',
    accuracy: 89.3,
    lastTrained: '3 days ago',
    predictions: 5640,
    category: 'risk',
    description: 'Evaluates business risks and provides probability scores for different scenarios'
  }
];

const modelMetrics = [
  { name: 'Active Models', value: 2, change: '+1', trend: 'up' },
  { name: 'Avg Accuracy', value: '90.7%', change: '+2.1%', trend: 'up' },
  { name: 'Total Predictions', value: '42.7K', change: '+12%', trend: 'up' },
  { name: 'Training Hours', value: '156h', change: '-8h', trend: 'down' },
];

export function AIModelsManager() {
  const [models, setModels] = useState(aiModels);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleToggleModel = (modelId) => {
    setModels(prev => prev.map(model => 
      model.id === modelId 
        ? { 
            ...model, 
            status: model.status === 'Active' ? 'Paused' : 'Active' 
          }
        : model
    ));
  };

  const filteredModels = selectedCategory === 'all' 
    ? models 
    : models.filter(model => model.category === selectedCategory);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'default';
      case 'Training': return 'secondary';
      case 'Paused': return 'outline';
      default: return 'secondary';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'forecasting': return TrendingUp;
      case 'behavior': return Brain;
      case 'market': return Target;
      case 'risk': return BarChart3;
      default: return Cpu;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">AI Models</h1>
          <p className="text-muted-foreground">Manage and monitor your AI models and algorithms</p>
        </div>
        
        <Button variant="dashboard" className="shadow-elegant">
          <Plus className="w-4 h-4 mr-2" />
          Deploy New Model
        </Button>
      </div>

      {/* Model Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {modelMetrics.map((metric, index) => (
          <Card key={index} className="glass-card border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.name}</p>
                  <p className="text-2xl font-bold mt-2">{metric.value}</p>
                </div>
                <Cpu className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex items-center mt-4">
                <TrendingUp className={`w-4 h-4 mr-1 ${
                  metric.trend === 'up' ? 'text-success' : 'text-destructive'
                }`} />
                <span className={`text-sm font-medium ${
                  metric.trend === 'up' ? 'text-success' : 'text-destructive'
                }`}>
                  {metric.change}
                </span>
                <span className="text-sm text-muted-foreground ml-1">this week</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Model Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="glass-panel">
          <TabsTrigger value="all">All Models</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
          <TabsTrigger value="risk">Risk</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-4 mt-6">
          {filteredModels.map((model) => {
            const CategoryIcon = getCategoryIcon(model.category);
            
            return (
              <Card key={model.id} className="glass-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <CategoryIcon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{model.name}</h3>
                        <div className="flex items-center space-x-3 mt-1">
                          <Badge variant="outline">{model.type}</Badge>
                          <Badge variant={getStatusColor(model.status)}>{model.status}</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="text-right mr-4">
                        <div className="text-sm font-medium">Accuracy</div>
                        <div className="text-2xl font-bold text-primary">{model.accuracy}%</div>
                      </div>
                      <Switch
                        checked={model.status === 'Active'}
                        onCheckedChange={() => handleToggleModel(model.id)}
                        disabled={model.status === 'Training'}
                      />
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Last Trained:</span>
                      <p className="text-sm">{model.lastTrained}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Predictions Made:</span>
                      <p className="text-sm">{model.predictions.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Model Accuracy:</span>
                      <Progress value={model.accuracy} className="h-2 mt-1" />
                    </div>
                  </div>

                  {model.status === 'Training' && (
                    <div className="glass-panel p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        <span className="text-sm font-medium">Training in Progress</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Estimated completion: 2 hours remaining
                      </p>
                      <Progress value={67} className="h-1 mt-2" />
                    </div>
                  )}

                  {model.status === 'Paused' && (
                    <div className="glass-panel p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Pause className="w-4 h-4 text-warning" />
                        <span className="text-sm font-medium text-warning">Model Paused</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Click the toggle to resume predictions
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}