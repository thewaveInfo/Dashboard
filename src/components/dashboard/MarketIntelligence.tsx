import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, TrendingUp, Shield, AlertTriangle, Star, Eye, Search } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const competitorData = [
  {
    name: 'TechCorp Inc.',
    marketShare: 28,
    growth: 12.5,
    threat: 'high',
    strengths: ['Strong R&D', 'Brand Recognition', 'Global Presence'],
    weaknesses: ['High Prices', 'Slow Innovation', 'Customer Service'],
    recentNews: 'Launched new AI product line',
    stockChange: '+5.2%'
  },
  {
    name: 'InnovateAI Ltd',
    marketShare: 22,
    growth: 18.3,
    threat: 'high',
    strengths: ['Cutting-edge AI', 'Agile Development', 'Cost Efficiency'],
    weaknesses: ['Limited Market', 'New Brand', 'Funding Concerns'],
    recentNews: 'Secured $50M Series B funding',
    stockChange: '+12.8%'
  },
  {
    name: 'DataSolutions Pro',
    marketShare: 15,
    growth: 8.7,
    threat: 'medium',
    strengths: ['Enterprise Focus', 'Compliance', 'Reliability'],
    weaknesses: ['Legacy Systems', 'Limited Innovation', 'High Costs'],
    recentNews: 'Partnership with Microsoft announced',
    stockChange: '+2.1%'
  }
];

const marketTrends = [
  { category: 'AI Integration', ourScore: 85, industry: 72, growth: '+15%' },
  { category: 'Customer Experience', ourScore: 78, industry: 68, growth: '+8%' },
  { category: 'Market Penetration', ourScore: 72, industry: 75, growth: '+5%' },
  { category: 'Innovation Speed', ourScore: 88, industry: 70, growth: '+22%' },
  { category: 'Price Competitiveness', ourScore: 65, industry: 78, growth: '-3%' },
];

const industryKPIs = [
  { metric: 'Average Deal Size', value: '$45K', change: '+12%', trend: 'up' },
  { metric: 'Sales Cycle Length', value: '89 days', change: '-5%', trend: 'down' },
  { metric: 'Customer Churn', value: '4.2%', change: '+1%', trend: 'up' },
  { metric: 'Market Growth Rate', value: '18.5%', change: '+3%', trend: 'up' },
];

const radarData = [
  { subject: 'Technology', A: 85, B: 65, fullMark: 100 },
  { subject: 'Market Share', A: 75, B: 80, fullMark: 100 },
  { subject: 'Customer Satisfaction', A: 90, B: 70, fullMark: 100 },
  { subject: 'Innovation', A: 88, B: 75, fullMark: 100 },
  { subject: 'Pricing', A: 65, B: 85, fullMark: 100 },
  { subject: 'Support', A: 82, B: 68, fullMark: 100 },
];

export function MarketIntelligence() {
  const [selectedCompetitor, setSelectedCompetitor] = useState(competitorData[0]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Market Intelligence Panel</h1>
          <p className="text-muted-foreground">Comprehensive competitor analysis and industry insights</p>
        </div>
        
        <Button variant="dashboard" className="shadow-elegant">
          <Search className="w-4 h-4 mr-2" />
          Deep Analysis
        </Button>
      </div>

      <Tabs defaultValue="competitors" className="space-y-6">
        <TabsList className="glass-panel border-dashboard-glass-border">
          <TabsTrigger value="competitors">Competitor Analysis</TabsTrigger>
          <TabsTrigger value="trends">Market Trends</TabsTrigger>
          <TabsTrigger value="intelligence">Industry KPIs</TabsTrigger>
        </TabsList>

        <TabsContent value="competitors" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Competitor Cards */}
            <div className="lg:col-span-2 space-y-4">
              {competitorData.map((competitor, index) => (
                <Card 
                  key={index} 
                  className={`glass-card border-0 cursor-pointer transition-all duration-200 ${
                    selectedCompetitor.name === competitor.name ? 'ring-2 ring-primary shadow-elegant' : 'hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedCompetitor(competitor)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{competitor.name}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <Badge variant={competitor.threat === 'high' ? 'destructive' : 'secondary'}>
                            {competitor.threat.toUpperCase()} THREAT
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Market Share: {competitor.marketShare}%
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{competitor.stockChange}</div>
                        <div className="text-xs text-muted-foreground">Stock Change</div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Growth Rate</span>
                        <span className="text-sm text-success">+{competitor.growth}%</span>
                      </div>
                      <Progress value={competitor.growth} className="h-2" />
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      <span className="font-medium">Recent:</span> {competitor.recentNews}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-success mb-2">Strengths</h4>
                        <ul className="text-xs space-y-1">
                          {competitor.strengths.slice(0, 2).map((strength, i) => (
                            <li key={i} className="flex items-center">
                              <Star className="w-3 h-3 text-success mr-1" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-destructive mb-2">Weaknesses</h4>
                        <ul className="text-xs space-y-1">
                          {competitor.weaknesses.slice(0, 2).map((weakness, i) => (
                            <li key={i} className="flex items-center">
                              <AlertTriangle className="w-3 h-3 text-destructive mr-1" />
                              {weakness}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Competitive Analysis Radar */}
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-primary" />
                  Competitive Position
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#9D9D9D' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                    <Radar 
                      name="Us" 
                      dataKey="A" 
                      stroke="#79B4B7" 
                      fill="#79B4B7" 
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Radar 
                      name="Competitor" 
                      dataKey="B" 
                      stroke="#9D9D9D" 
                      fill="#9D9D9D" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-primary rounded-full mr-2" />
                    <span className="text-sm">Our Company</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-muted-foreground rounded-full mr-2" />
                    <span className="text-sm">Top Competitor</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                  Performance vs Industry
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marketTrends.map((trend, index) => (
                    <div key={index} className="glass-panel p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-medium">{trend.category}</span>
                        <Badge variant={trend.ourScore > trend.industry ? 'default' : 'secondary'}>
                          {trend.growth}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Our Score: {trend.ourScore}</span>
                          <span>Industry: {trend.industry}</span>
                        </div>
                        <Progress value={trend.ourScore} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-primary" />
                  Market Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="glass-panel p-4 rounded-lg">
                    <h4 className="font-medium text-success mb-2">Emerging Technologies</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      AI integration showing 22% growth opportunity above industry average
                    </p>
                    <Button variant="outline" size="sm">Explore</Button>
                  </div>
                  
                  <div className="glass-panel p-4 rounded-lg">
                    <h4 className="font-medium text-info mb-2">Market Expansion</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Untapped segments in mid-market showing high conversion potential
                    </p>
                    <Button variant="outline" size="sm">Analyze</Button>
                  </div>
                  
                  <div className="glass-panel p-4 rounded-lg">
                    <h4 className="font-medium text-warning mb-2">Pricing Strategy</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Competitive pricing adjustments could increase market share by 8%
                    </p>
                    <Button variant="outline" size="sm">Review</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="intelligence" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {industryKPIs.map((kpi, index) => (
              <Card key={index} className="glass-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{kpi.metric}</p>
                      <p className="text-2xl font-bold mt-2">{kpi.value}</p>
                    </div>
                    <Eye className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex items-center mt-4">
                    <TrendingUp className={`w-4 h-4 mr-1 ${
                      kpi.trend === 'up' ? 'text-success' : 'text-destructive'
                    }`} />
                    <span className={`text-sm font-medium ${
                      kpi.trend === 'up' ? 'text-success' : 'text-destructive'
                    }`}>
                      {kpi.change}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>Industry Benchmark Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marketTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="category" stroke="#9D9D9D" />
                  <YAxis stroke="#9D9D9D" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--dashboard-glass))',
                      border: '1px solid hsl(var(--dashboard-glass-border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="ourScore" fill="#79B4B7" name="Our Performance" />
                  <Bar dataKey="industry" fill="#9D9D9D" name="Industry Average" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}