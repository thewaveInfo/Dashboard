import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Download, FileText, Calendar, Filter, Database, Plus } from 'lucide-react';

interface ExportJob {
  id: string;
  name: string;
  format: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  downloadUrl?: string;
}

const initialExports: ExportJob[] = [
  {
    id: '1',
    name: 'sales_export_2025-08-01.csv',
    format: 'csv',
    status: 'completed',
    createdAt: '2025-01-20 10:30',
    downloadUrl: '#'
  },
  {
    id: '2',
    name: 'kpi_q2_2025.xlsx',
    format: 'xlsx',
    status: 'completed',
    createdAt: '2025-01-19 15:45',
    downloadUrl: '#'
  },
  {
    id: '3',
    name: 'user_data_2025-01-20.json',
    format: 'json',
    status: 'processing',
    createdAt: '2025-01-20 14:20'
  }
];

export function ExportData() {
  const [exportJobs, setExportJobs] = useState<ExportJob[]>(initialExports);
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    dateRange: '',
    filter: '',
    dataSource: 'all'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateExport = () => {
    if (!exportConfig.dateRange.trim()) {
      toast({
        title: "Date Range Required",
        description: "Please specify a date range for the export.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate export generation
    setTimeout(() => {
      const newExport: ExportJob = {
        id: Date.now().toString(),
        name: `export_${Date.now()}.${exportConfig.format}`,
        format: exportConfig.format,
        status: 'processing',
        createdAt: new Date().toLocaleString()
      };
      
      setExportJobs(prev => [newExport, ...prev]);
      setIsGenerating(false);
      
      toast({
        title: "Export Started",
        description: "Your export is being generated. You'll be notified when it's ready.",
      });

      // Simulate completion after 3 seconds
      setTimeout(() => {
        setExportJobs(prev => 
          prev.map(job => 
            job.id === newExport.id 
              ? { ...job, status: 'completed', downloadUrl: '#' }
              : job
          )
        );
        toast({
          title: "Export Complete",
          description: "Your export is ready for download.",
        });
      }, 3000);
    }, 2000);
  };

  const downloadExport = (job: ExportJob) => {
    toast({
      title: "Download Started",
      description: `${job.name} is being downloaded.`,
    });
    
    // Simulate download
    setTimeout(() => {
      toast({
        title: "Download Complete",
        description: `${job.name} has been downloaded successfully.`,
      });
    }, 1500);
  };

  const getStatusBadge = (status: ExportJob['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'processing':
        return <Badge variant="default">Processing</Badge>;
      case 'completed':
        return <Badge variant="outline" className="text-green-600">Completed</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Export Data</h2>
        <Button variant="outline">
          <Database className="w-4 h-4 mr-2" />
          Add Data Source
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Export Options
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Format</Label>
            <Select 
              value={exportConfig.format}
              onValueChange={(value) => setExportConfig(prev => ({ ...prev, format: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Data Source</Label>
            <Select 
              value={exportConfig.dataSource}
              onValueChange={(value) => setExportConfig(prev => ({ ...prev, dataSource: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Data</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="analytics">Analytics</SelectItem>
                <SelectItem value="workflows">Workflows</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Date Range</Label>
            <Input 
              placeholder="2024-01-01 to 2024-12-31"
              value={exportConfig.dateRange}
              onChange={(e) => setExportConfig(prev => ({ ...prev, dateRange: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Filter (optional)</Label>
            <Input 
              placeholder="e.g., status = 'active' AND region = 'EMEA'"
              value={exportConfig.filter}
              onChange={(e) => setExportConfig(prev => ({ ...prev, filter: e.target.value }))}
            />
          </div>
          <div className="sm:col-span-2">
            <Button 
              onClick={generateExport} 
              disabled={isGenerating || !exportConfig.dateRange.trim()}
            >
              {isGenerating ? 'Generating...' : 'Generate Export'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Exports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {exportJobs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No exports yet</p>
            </div>
          ) : (
            exportJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center space-x-3">
                  <div>
                    <div className="font-medium text-sm">{job.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Created: {job.createdAt} • Format: {job.format.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(job.status)}
                  {job.status === 'completed' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => downloadExport(job)}
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default ExportData;


