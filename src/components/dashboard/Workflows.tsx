import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Play, Pause, Edit, Trash2, Plus, Clock } from 'lucide-react';

interface Workflow {
  id: string;
  name: string;
  status: 'Active' | 'Paused' | 'Stopped';
  runs: string;
  lastRun?: string;
  nextRun?: string;
}

const initialWorkflows: Workflow[] = [
  { 
    id: 'wf-101', 
    name: 'Daily Data Sync', 
    status: 'Active', 
    runs: '06:00 UTC',
    lastRun: '2 hours ago',
    nextRun: 'Tomorrow 06:00 UTC'
  },
  { 
    id: 'wf-204', 
    name: 'Anomaly Detection', 
    status: 'Paused', 
    runs: 'Every 15 min',
    lastRun: '1 day ago',
    nextRun: 'Paused'
  },
  { 
    id: 'wf-310', 
    name: 'Monthly KPI Report', 
    status: 'Active', 
    runs: '1st of month',
    lastRun: '2 weeks ago',
    nextRun: 'Next month 1st'
  },
];

export function Workflows() {
  const [workflows, setWorkflows] = useState<Workflow[]>(initialWorkflows);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newWorkflow, setNewWorkflow] = useState({ name: '', schedule: 'daily', time: '06:00' });
  const [editingWorkflow, setEditingWorkflow] = useState<Workflow | null>(null);
  const { toast } = useToast();

  const createWorkflow = () => {
    if (!newWorkflow.name.trim()) return;
    
    const workflow: Workflow = {
      id: `wf-${Date.now()}`,
      name: newWorkflow.name,
      status: 'Active',
      runs: `${newWorkflow.time} ${newWorkflow.schedule}`,
      lastRun: 'Never',
      nextRun: 'In 1 hour'
    };
    
    setWorkflows(prev => [...prev, workflow]);
    setNewWorkflow({ name: '', schedule: 'daily', time: '06:00' });
    setShowCreateForm(false);
    toast({
      title: "Workflow Created",
      description: `${workflow.name} has been created successfully.`,
    });
  };

  const runWorkflow = (id: string) => {
    setWorkflows(prev => 
      prev.map(w => 
        w.id === id 
          ? { ...w, lastRun: 'Just now', nextRun: 'In 1 hour' }
          : w
      )
    );
    toast({
      title: "Workflow Started",
      description: "Workflow is now running in the background.",
    });
  };

  const toggleWorkflowStatus = (id: string) => {
    setWorkflows(prev => 
      prev.map(w => 
        w.id === id 
          ? { 
              ...w, 
              status: w.status === 'Active' ? 'Paused' : 'Active',
              nextRun: w.status === 'Active' ? 'Paused' : 'In 1 hour'
            }
          : w
      )
    );
    toast({
      title: "Status Updated",
      description: "Workflow status has been updated.",
    });
  };

  const deleteWorkflow = (id: string) => {
    setWorkflows(prev => prev.filter(w => w.id !== id));
    toast({
      title: "Workflow Deleted",
      description: "Workflow has been removed successfully.",
    });
  };

  const editWorkflow = (workflow: Workflow) => {
    setEditingWorkflow(workflow);
    setNewWorkflow({ 
      name: workflow.name, 
      schedule: 'daily', 
      time: '06:00' 
    });
    setShowCreateForm(true);
  };

  const saveEdit = () => {
    if (!editingWorkflow || !newWorkflow.name.trim()) return;
    
    setWorkflows(prev => 
      prev.map(w => 
        w.id === editingWorkflow.id 
          ? { ...w, name: newWorkflow.name, runs: `${newWorkflow.time} ${newWorkflow.schedule}` }
          : w
      )
    );
    setEditingWorkflow(null);
    setNewWorkflow({ name: '', schedule: 'daily', time: '06:00' });
    setShowCreateForm(false);
    toast({
      title: "Workflow Updated",
      description: "Workflow has been updated successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Workflows</h2>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      {/* Create/Edit Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingWorkflow ? 'Edit Workflow' : 'Create New Workflow'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="name">Workflow Name</Label>
                <Input
                  id="name"
                  placeholder="Enter workflow name"
                  value={newWorkflow.name}
                  onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schedule">Schedule</Label>
                <Select
                  value={newWorkflow.schedule}
                  onValueChange={(value) => setNewWorkflow(prev => ({ ...prev, schedule: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={newWorkflow.time}
                  onChange={(e) => setNewWorkflow(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={editingWorkflow ? saveEdit : createWorkflow} disabled={!newWorkflow.name.trim()}>
                {editingWorkflow ? 'Save Changes' : 'Create Workflow'}
              </Button>
              <Button variant="outline" onClick={() => {
                setShowCreateForm(false);
                setEditingWorkflow(null);
                setNewWorkflow({ name: '', schedule: 'daily', time: '06:00' });
              }}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {workflows.map((workflow) => (
          <Card key={workflow.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span>{workflow.name}</span>
                <Badge variant={workflow.status === 'Active' ? 'default' : 'secondary'}>
                  {workflow.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-muted-foreground">
                <div>Schedule: {workflow.runs}</div>
                <div>Last run: {workflow.lastRun}</div>
                <div>Next run: {workflow.nextRun}</div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => runWorkflow(workflow.id)}
                  disabled={workflow.status === 'Paused'}
                >
                  <Play className="w-3 h-3 mr-1" />
                  Run Now
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => toggleWorkflowStatus(workflow.id)}
                >
                  {workflow.status === 'Active' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => editWorkflow(workflow)}
                >
                  <Edit className="w-3 h-3" />
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => deleteWorkflow(workflow.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Workflows;


