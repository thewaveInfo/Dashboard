import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Target, Play, RotateCcw, Save, GitCompare, TrendingUp, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Area } from 'recharts';

const scenarioData = {
  conservative: [
    { month: 'Jan', revenue: 100000, customers: 1200, costs: 75000 },
    { month: 'Feb', revenue: 105000, customers: 1250, costs: 77000 },
    { month: 'Mar', revenue: 110000, customers: 1300, costs: 79000 },
    { month: 'Apr', revenue: 115000, customers: 1350, costs: 81000 },
    { month: 'May', revenue: 120000, customers: 1400, costs: 83000 },
    { month: 'Jun', revenue: 125000, customers: 1450, costs: 85000 },
  ],
  optimistic: [
    { month: 'Jan', revenue: 100000, customers: 1200, costs: 75000 },
    { month: 'Feb', revenue: 115000, customers: 1300, costs: 78000 },
    { month: 'Mar', revenue: 132000, customers: 1420, costs: 81000 },
    { month: 'Apr', revenue: 150000, customers: 1560, costs: 84000 },
    { month: 'May', revenue: 172000, customers: 1720, costs: 87000 },
    { month: 'Jun', revenue: 198000, customers: 1900, costs: 90000 },
  ],
  pessimistic: [
    { month: 'Jan', revenue: 100000, customers: 1200, costs: 75000 },
    { month: 'Feb', revenue: 98000, customers: 1180, costs: 76000 },
    { month: 'Mar', revenue: 95000, customers: 1150, costs: 77000 },
    { month: 'Apr', revenue: 93000, customers: 1120, costs: 78000 },
    { month: 'May', revenue: 90000, customers: 1100, costs: 79000 },
    { month: 'Jun', revenue: 88000, customers: 1080, costs: 80000 },
  ]
};

const simulationVariables = [
  { name: 'Market Growth Rate', min: -10, max: 30, default: 12, unit: '%' },
  { name: 'Customer Acquisition Cost', min: 50, max: 200, default: 100, unit: '$' },
  { name: 'Conversion Rate', min: 1, max: 10, default: 3.5, unit: '%' },
  { name: 'Monthly Churn Rate', min: 1, max: 8, default: 4.2, unit: '%' },
  { name: 'Average Deal Size', min: 1000, max: 10000, default: 4500, unit: '$' },
  { name: 'Operational Cost Growth', min: 0, max: 15, default: 5, unit: '%' },
];

export function ScenarioSimulation() {
  const [activeScenario, setActiveScenario] = useState('conservative');
  const [simulationParams, setSimulationParams] = useState(
    simulationVariables.reduce((acc, variable) => ({
      ...acc,
      [variable.name]: [variable.default]
    }), {})
  );
  const [isSimulating, setIsSimulating] = useState(false);
  const [savedScenarios, setSavedScenarios] = useState([]);

  const handleParameterChange = (name, value) => {
    setSimulationParams(prev => ({ ...prev, [name]: value }));
  };

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      // In a real app, this would trigger actual simulation calculations
    }, 2000);
  };

  const resetParameters = () => {
    setSimulationParams(
      simulationVariables.reduce((acc, variable) => ({
        ...acc,
        [variable.name]: [variable.default]
      }), {})
    );
  };

  const saveScenario = () => {
    const scenarioName = `Scenario ${savedScenarios.length + 1}`;
    setSavedScenarios(prev => [...prev, {
      name: scenarioName,
      params: { ...simulationParams },
      createdAt: new Date().toLocaleString()
    }]);
  };

  const getCurrentData = () => scenarioData[activeScenario] || scenarioData.conservative;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Scenario Simulation Tool</h1>
          <p className="text-muted-foreground">Interactive "what if" analysis and outcome modeling</p>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={resetParameters}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" onClick={saveScenario}>
            <Save className="w-4 h-4 mr-2" />
            Save Scenario
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Parameter Controls */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-primary" />
              Simulation Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {simulationVariables.map((variable) => (
              <div key={variable.name} className="space-y-2">
                <Label className="text-sm font-medium">{variable.name}</Label>
                <div className="flex items-center space-x-3">
                  <Slider
                    value={simulationParams[variable.name] || [variable.default]}
                    onValueChange={(value) => handleParameterChange(variable.name, value)}
                    min={variable.min}
                    max={variable.max}
                    step={variable.name.includes('Rate') ? 0.1 : variable.max > 1000 ? 100 : 1}
                    className="flex-1"
                  />
                  <div className="w-16 text-sm font-medium">
                    {simulationParams[variable.name]?.[0] || variable.default}{variable.unit}
                  </div>
                </div>
              </div>
            ))}
            
            <Button 
              variant="dashboard" 
              className="w-full" 
              onClick={runSimulation}
              disabled={isSimulating}
            >
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Simulating...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Simulation Results */}
        <div className="lg:col-span-3 space-y-6">
          {/* Scenario Tabs */}
          <Tabs value={activeScenario} onValueChange={setActiveScenario}>
            <TabsList className="glass-panel">
              <TabsTrigger value="conservative" className="flex items-center">
                <Badge variant="secondary" className="mr-2 w-2 h-2 p-0 bg-info" />
                Conservative
              </TabsTrigger>
              <TabsTrigger value="optimistic" className="flex items-center">
                <Badge variant="secondary" className="mr-2 w-2 h-2 p-0 bg-success" />
                Optimistic
              </TabsTrigger>
              <TabsTrigger value="pessimistic" className="flex items-center">
                <Badge variant="secondary" className="mr-2 w-2 h-2 p-0 bg-destructive" />
                Pessimistic
              </TabsTrigger>
            </TabsList>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
              {/* Key Metrics */}
              <Card className="glass-card border-0">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">
                      ${getCurrentData()[getCurrentData().length - 1]?.revenue?.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Projected Revenue</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {getCurrentData()[getCurrentData().length - 1]?.customers?.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Customers</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-info">
                      {Math.round(
                        ((getCurrentData()[getCurrentData().length - 1]?.revenue - getCurrentData()[getCurrentData().length - 1]?.costs) / getCurrentData()[getCurrentData().length - 1]?.revenue) * 100
                      )}%
                    </div>
                    <div className="text-sm text-muted-foreground">Profit Margin</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Chart Visualization */}
            <TabsContent value={activeScenario} className="mt-6">
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                    {activeScenario.charAt(0).toUpperCase() + activeScenario.slice(1)} Scenario Projection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={getCurrentData()}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#9D9D9D" />
                      <YAxis yAxisId="revenue" orientation="left" stroke="#9D9D9D" />
                      <YAxis yAxisId="customers" orientation="right" stroke="#9D9D9D" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--dashboard-glass))',
                          border: '1px solid hsl(var(--dashboard-glass-border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Area 
                        yAxisId="revenue"
                        type="monotone" 
                        dataKey="costs" 
                        fill="#F8F0DF" 
                        stroke="#F8F0DF"
                        name="Costs"
                        fillOpacity={0.3}
                      />
                      <Bar 
                        yAxisId="customers"
                        dataKey="customers" 
                        fill="#9D9D9D"
                        fillOpacity={0.6}
                        name="Customers"
                      />
                      <Line 
                        yAxisId="revenue"
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#79B4B7" 
                        strokeWidth={3}
                        dot={{ fill: '#79B4B7', strokeWidth: 2 }}
                        name="Revenue"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Risk Assessment */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-primary" />
                Risk Assessment & Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-panel p-4 rounded-lg">
                  <h4 className="font-medium text-success mb-2">Low Risk Factors</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Stable customer retention</li>
                    <li>• Conservative growth assumptions</li>
                    <li>• Established market position</li>
                  </ul>
                </div>
                
                <div className="glass-panel p-4 rounded-lg">
                  <h4 className="font-medium text-warning mb-2">Medium Risk Factors</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Market volatility impact</li>
                    <li>• Seasonal demand fluctuation</li>
                    <li>• Competition intensification</li>
                  </ul>
                </div>
                
                <div className="glass-panel p-4 rounded-lg">
                  <h4 className="font-medium text-destructive mb-2">High Risk Factors</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Economic downturn scenario</li>
                    <li>• Regulatory changes impact</li>
                    <li>• Technology disruption risk</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Saved Scenarios */}
          {savedScenarios.length > 0 && (
            <Card className="glass-card border-0">
              <CardHeader>
              <CardTitle className="flex items-center">
                <GitCompare className="w-5 h-5 mr-2 text-primary" />
                Saved Scenarios
              </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {savedScenarios.map((scenario, index) => (
                    <div key={index} className="flex justify-between items-center p-3 glass-panel rounded-lg">
                      <div>
                        <span className="font-medium">{scenario.name}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          Saved {scenario.createdAt}
                        </span>
                      </div>
                      <Button variant="outline" size="sm">
                        Load
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}