import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileText, Database, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface ImportJob {
  id: string;
  name: string;
  format: string;
  target: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  createdAt: string;
  recordsProcessed?: number;
  totalRecords?: number;
}

const initialImports: ImportJob[] = [
  {
    id: '1',
    name: 'customers_july.csv',
    format: 'csv',
    target: 'sales',
    status: 'completed',
    progress: 100,
    createdAt: '2025-01-20 10:30',
    recordsProcessed: 1250,
    totalRecords: 1250
  },
  {
    id: '2',
    name: 'ga_events.json',
    format: 'json',
    target: 'marketing',
    status: 'processing',
    progress: 65,
    createdAt: '2025-01-19 15:45',
    recordsProcessed: 650,
    totalRecords: 1000
  }
];

export function ImportData() {
  const [importJobs, setImportJobs] = useState<ImportJob[]>(initialImports);
  const [importConfig, setImportConfig] = useState({
    format: 'csv',
    target: 'sales',
    file: null as File | null
  });
  const [isImporting, setIsImporting] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImportConfig(prev => ({ ...prev, file }));
    }
  };

  const startImport = () => {
    if (!importConfig.file) {
      toast({
        title: "No File Selected",
        description: "Please select a file to import.",
        variant: "destructive"
      });
      return;
    }

    setIsImporting(true);
    
    // Simulate import process
    const newImport: ImportJob = {
      id: Date.now().toString(),
      name: importConfig.file.name,
      format: importConfig.format,
      target: importConfig.target,
      status: 'processing',
      progress: 0,
      createdAt: new Date().toLocaleString(),
      totalRecords: Math.floor(Math.random() * 1000) + 100
    };
    
    setImportJobs(prev => [newImport, ...prev]);
    setImportConfig(prev => ({ ...prev, file: null }));
    
    toast({
      title: "Import Started",
      description: "Your file is being processed. You'll be notified when it's complete.",
    });

    // Simulate progress updates
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        
        setImportJobs(prev => 
          prev.map(job => 
            job.id === newImport.id 
              ? { 
                  ...job, 
                  status: 'completed', 
                  progress: 100,
                  recordsProcessed: job.totalRecords
                }
              : job
          )
        );
        
        setIsImporting(false);
        toast({
          title: "Import Complete",
          description: `Successfully imported ${newImport.totalRecords} records.`,
        });
      } else {
        setImportJobs(prev => 
          prev.map(job => 
            job.id === newImport.id 
              ? { 
                  ...job, 
                  progress: Math.round(progress),
                  recordsProcessed: Math.round((progress / 100) * (job.totalRecords || 0))
                }
              : job
          )
        );
      }
    }, 500);
  };

  const getStatusBadge = (status: ImportJob['status']) => {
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

  const getStatusIcon = (status: ImportJob['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'processing':
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Import Data</h2>
        <Button variant="outline">
          <Database className="w-4 h-4 mr-2" />
          Add Data Source
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload File
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="file">Data File</Label>
            <Input 
              id="file" 
              type="file" 
              accept=".csv,.json,.xlsx,.xls"
              onChange={handleFileChange}
            />
            {importConfig.file && (
              <div className="text-sm text-muted-foreground">
                Selected: {importConfig.file.name} ({(importConfig.file.size / 1024).toFixed(1)} KB)
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label>Format</Label>
            <Select 
              value={importConfig.format}
              onValueChange={(value) => setImportConfig(prev => ({ ...prev, format: value }))}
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
            <Label>Destination</Label>
            <Select 
              value={importConfig.target}
              onValueChange={(value) => setImportConfig(prev => ({ ...prev, target: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select dataset" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
                <SelectItem value="analytics">Analytics</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Button 
              onClick={startImport} 
              disabled={isImporting || !importConfig.file}
            >
              {isImporting ? 'Importing...' : 'Start Import'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Imports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {importJobs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No imports yet</p>
            </div>
          ) : (
            importJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(job.status)}
                  <div>
                    <div className="font-medium text-sm">{job.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Target: {job.target} • Created: {job.createdAt}
                    </div>
                    {job.status === 'processing' && (
                      <div className="mt-1">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Progress: {job.progress}%</span>
                          <span>{job.recordsProcessed}/{job.totalRecords} records</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1">
                          <div 
                            className="bg-blue-600 h-1 rounded-full transition-all duration-300" 
                            style={{ width: `${job.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(job.status)}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default ImportData;


