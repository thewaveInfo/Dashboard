import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { HelpCircle, MessageSquare, FileText, ExternalLink, Send, Clock, CheckCircle } from 'lucide-react';

interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

const initialTickets: SupportTicket[] = [
  {
    id: '1',
    title: 'API Integration Issue',
    description: 'Having trouble connecting to external API endpoints',
    category: 'Technical',
    priority: 'high',
    status: 'in-progress',
    createdAt: '2025-01-20 10:30',
    updatedAt: '2025-01-20 14:15'
  },
  {
    id: '2',
    title: 'Data Import Problem',
    description: 'CSV import is failing with validation errors',
    category: 'Data',
    priority: 'medium',
    status: 'resolved',
    createdAt: '2025-01-19 15:45',
    updatedAt: '2025-01-20 09:30'
  }
];

const documentationLinks = [
  { title: 'Getting Started', url: '#', description: 'Quick setup guide for new users' },
  { title: 'Data Sources Guide', url: '#', description: 'How to connect and manage data sources' },
  { title: 'Using AI Models', url: '#', description: 'Deploy and manage AI models' },
  { title: 'API Documentation', url: '#', description: 'Complete API reference' },
  { title: 'Troubleshooting', url: '#', description: 'Common issues and solutions' },
  { title: 'Best Practices', url: '#', description: 'Recommended workflows and tips' }
];

export function HelpSupport() {
  const [tickets, setTickets] = useState<SupportTicket[]>(initialTickets);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: '',
    description: '',
    category: 'Technical',
    priority: 'medium' as const
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const submitTicket = () => {
    if (!newTicket.title.trim() || !newTicket.description.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in both title and description.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate ticket submission
    setTimeout(() => {
      const ticket: SupportTicket = {
        id: Date.now().toString(),
        title: newTicket.title,
        description: newTicket.description,
        category: newTicket.category,
        priority: newTicket.priority,
        status: 'open',
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString()
      };
      
      setTickets(prev => [ticket, ...prev]);
      setNewTicket({ title: '', description: '', category: 'Technical', priority: 'medium' });
      setShowTicketForm(false);
      setIsSubmitting(false);
      
      toast({
        title: "Ticket Submitted",
        description: "Your support ticket has been submitted successfully. We'll get back to you soon.",
      });
    }, 2000);
  };

  const getPriorityBadge = (priority: SupportTicket['priority']) => {
    switch (priority) {
      case 'low':
        return <Badge variant="outline">Low</Badge>;
      case 'medium':
        return <Badge variant="secondary">Medium</Badge>;
      case 'high':
        return <Badge variant="default">High</Badge>;
      case 'urgent':
        return <Badge variant="destructive">Urgent</Badge>;
    }
  };

  const getStatusBadge = (status: SupportTicket['status']) => {
    switch (status) {
      case 'open':
        return <Badge variant="outline" className="text-blue-600">Open</Badge>;
      case 'in-progress':
        return <Badge variant="default">In Progress</Badge>;
      case 'resolved':
        return <Badge variant="outline" className="text-green-600">Resolved</Badge>;
      case 'closed':
        return <Badge variant="secondary">Closed</Badge>;
    }
  };

  const getStatusIcon = (status: SupportTicket['status']) => {
    switch (status) {
      case 'open':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'in-progress':
        return <MessageSquare className="w-4 h-4 text-orange-500" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'closed':
        return <CheckCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Help & Support</h2>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Documentation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            {documentationLinks.map((link, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <div>
                  <div className="font-medium text-sm">{link.title}</div>
                  <div className="text-xs text-muted-foreground">{link.description}</div>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Contact Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showTicketForm ? (
            <div className="text-center py-8">
              <HelpCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">
                Need help? Submit a support ticket and we'll get back to you as soon as possible.
              </p>
              <Button onClick={() => setShowTicketForm(true)}>
                <Send className="w-4 h-4 mr-2" />
                Submit Ticket
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Ticket Title</Label>
                <Input 
                  id="title"
                  placeholder="Brief description of your issue"
                  value={newTicket.title}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description"
                  placeholder="Describe your issue or question in detail..."
                  value={newTicket.description}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={newTicket.category}
                    onValueChange={(value) => setNewTicket(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technical">Technical</SelectItem>
                      <SelectItem value="Data">Data</SelectItem>
                      <SelectItem value="Billing">Billing</SelectItem>
                      <SelectItem value="Feature Request">Feature Request</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select 
                    value={newTicket.priority}
                    onValueChange={(value: SupportTicket['priority']) => setNewTicket(prev => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button 
                  onClick={submitTicket} 
                  disabled={isSubmitting || !newTicket.title.trim() || !newTicket.description.trim()}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowTicketForm(false);
                    setNewTicket({ title: '', description: '', category: 'Technical', priority: 'medium' });
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Tickets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {tickets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No tickets yet</p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(ticket.status)}
                  <div>
                    <div className="font-medium text-sm">{ticket.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {ticket.category} • Created: {ticket.createdAt}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getPriorityBadge(ticket.priority)}
                  {getStatusBadge(ticket.status)}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default HelpSupport;


