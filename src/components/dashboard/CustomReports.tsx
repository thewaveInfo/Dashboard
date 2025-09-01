import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText, Download, Share, Calendar, Filter, BarChart, PieChart, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const reportTemplates = [
  {
    id: 1,
    name: 'Executive Summary',
    description: 'High-level overview of key metrics and trends for leadership',
    type: 'Executive',
    frequency: 'Weekly',
    lastGenerated: '2 hours ago',
    status: 'Ready',
    metrics: ['Revenue', 'Growth', 'Market Share', 'Customer Satisfaction']
  },
  {
    id: 2,
    name: 'Market Analysis Deep Dive',
    description: 'Comprehensive competitive landscape and market opportunity analysis',
    type: 'Strategic',
    frequency: 'Monthly',
    lastGenerated: '1 day ago',
    status: 'Generating',
    metrics: ['Competitor Analysis', 'Market Trends', 'SWOT Analysis', 'Opportunities']
  },
  {
    id: 3,
    name: 'Predictive Forecast Report',
    description: 'AI-driven predictions and scenario modeling for next quarter',
    type: 'Predictive',
    frequency: 'Quarterly',
    lastGenerated: '3 days ago',
    status: 'Ready',
    metrics: ['Revenue Forecast', 'Customer Growth', 'Risk Assessment', 'Scenarios']
  },
  {
    id: 4,
    name: 'Customer Intelligence Brief',
    description: 'Customer behavior patterns and engagement analytics',
    type: 'Customer',
    frequency: 'Bi-weekly',
    lastGenerated: '5 hours ago',
    status: 'Ready',
    metrics: ['Behavior Analysis', 'Segmentation', 'Churn Risk', 'Lifetime Value']
  }
];

const customizeOptions = {
  timeRange: ['Last 7 days', 'Last 30 days', 'Last 3 months', 'Last 6 months', 'Last year'],
  format: ['PDF', 'Excel', 'PowerPoint', 'CSV'],
  sections: [
    'Executive Summary',
    'Key Metrics Overview',
    'Trend Analysis',
    'Competitive Intelligence',
    'Predictive Insights',
    'Risk Assessment',
    'Recommendations',
    'Appendix'
  ],
  visualizations: [
    'Line Charts',
    'Bar Charts',
    'Pie Charts',
    'Heat Maps',
    'Scatter Plots',
    'Radar Charts'
  ]
};

export function CustomReports() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [timeRange, setTimeRange] = useState('Last 30 days');
  const [format, setFormat] = useState('PDF');
  const [selectedSections, setSelectedSections] = useState(['Executive Summary', 'Key Metrics Overview', 'Trend Analysis']);
  const [selectedVisualizations, setSelectedVisualizations] = useState(['Line Charts', 'Bar Charts']);
  const { toast } = useToast();

  const handleGenerateReport = (template) => {
    setIsGenerating(true);
    toast({
      title: "Report Generation Started",
      description: `Generating ${template.name} report...`,
    });
    
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Report Generated Successfully",
        description: `Your ${template.name} is ready for download.`,
      });
    }, 3000);
  };

  const handleSectionToggle = (section) => {
    setSelectedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleVisualizationToggle = (viz) => {
    setSelectedVisualizations(prev => 
      prev.includes(viz) 
        ? prev.filter(v => v !== viz)
        : [...prev, viz]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Custom Reports</h1>
          <p className="text-muted-foreground">AI-driven report generation and customization</p>
        </div>
        
        <Button variant="dashboard" className="shadow-elegant">
          <FileText className="w-4 h-4 mr-2" />
          Create New Template
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Templates */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Available Report Templates</h2>
          <div className="space-y-4">
            {reportTemplates.map((template) => (
              <Card 
                key={template.id} 
                className={`glass-card border-0 cursor-pointer transition-all duration-200 ${
                  selectedTemplate?.id === template.id ? 'ring-2 ring-primary shadow-elegant' : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedTemplate(template)}
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{template.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <Badge variant={template.status === 'Ready' ? 'default' : 'secondary'}>
                        {template.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {template.type}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-1" />
                        {template.frequency}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Last: {template.lastGenerated}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium mb-2">Included Metrics:</h4>
                    <div className="flex flex-wrap gap-2">
                      {template.metrics.map((metric, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {metric}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGenerateReport(template);
                      }}
                      disabled={isGenerating || template.status === 'Generating'}
                      className="flex-1"
                    >
                      {isGenerating || template.status === 'Generating' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Generate
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Share className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Customization Panel */}
        <div className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2 text-primary" />
                Customize Report
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Time Range</label>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="glass-panel">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {customizeOptions.timeRange.map((range) => (
                      <SelectItem key={range} value={range}>{range}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Export Format</label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger className="glass-panel">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {customizeOptions.format.map((fmt) => (
                      <SelectItem key={fmt} value={fmt}>{fmt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-3 block">Include Sections</label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {customizeOptions.sections.map((section) => (
                    <div key={section} className="flex items-center space-x-2">
                      <Checkbox
                        id={section}
                        checked={selectedSections.includes(section)}
                        onCheckedChange={() => handleSectionToggle(section)}
                      />
                      <label htmlFor={section} className="text-sm">{section}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-3 block">Visualizations</label>
                <div className="space-y-2">
                  {customizeOptions.visualizations.map((viz) => (
                    <div key={viz} className="flex items-center space-x-2">
                      <Checkbox
                        id={viz}
                        checked={selectedVisualizations.includes(viz)}
                        onCheckedChange={() => handleVisualizationToggle(viz)}
                      />
                      <label htmlFor={viz} className="text-sm">{viz}</label>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="dashboard" className="w-full">
                Generate Custom Report
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start glass-panel">
                <BarChart className="w-4 h-4 mr-2" />
                Performance Summary
              </Button>
              <Button variant="outline" className="w-full justify-start glass-panel">
                <PieChart className="w-4 h-4 mr-2" />
                Market Share Report
              </Button>
              <Button variant="outline" className="w-full justify-start glass-panel">
                <TrendingUp className="w-4 h-4 mr-2" />
                Forecast Analysis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}