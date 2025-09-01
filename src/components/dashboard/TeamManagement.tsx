import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Mail, UserPlus, MoreVertical, Edit, Trash2 } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Editor' | 'Viewer';
  status: 'Active' | 'Invited' | 'Inactive';
  avatar?: string;
  lastActive?: string;
}

const initialUsers: TeamMember[] = [
  { 
    id: '1', 
    name: 'Alex Johnson', 
    email: 'alex@thewaveinfotech.com', 
    role: 'Admin', 
    status: 'Active',
    lastActive: '2 minutes ago'
  },
  { 
    id: '2', 
    name: 'Priya Singh', 
    email: 'priya@thewaveinfotech.com', 
    role: 'Manager', 
    status: 'Active',
    lastActive: '1 hour ago'
  },
  { 
    id: '3', 
    name: 'Diego Torres', 
    email: 'diego@thewaveinfotech.com', 
    role: 'Editor', 
    status: 'Invited',
    lastActive: 'Never'
  },
  { 
    id: '4', 
    name: 'Sarah Chen', 
    email: 'sarah@thewaveinfotech.com', 
    role: 'Viewer', 
    status: 'Active',
    lastActive: '3 hours ago'
  }
];

export function TeamManagement() {
  const [users, setUsers] = useState<TeamMember[]>(initialUsers);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Viewer' as const });

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleInvite = () => {
    if (!newMember.name || !newMember.email) return;
    
    const newUser: TeamMember = {
      id: Date.now().toString(),
      name: newMember.name,
      email: newMember.email,
      role: newMember.role,
      status: 'Invited',
      lastActive: 'Never'
    };
    
    setUsers(prev => [...prev, newUser]);
    setNewMember({ name: '', email: '', role: 'Viewer' });
    setShowInviteForm(false);
  };

  const removeMember = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const changeRole = (id: string, newRole: TeamMember['role']) => {
    setUsers(prev => 
      prev.map(user => 
        user.id === id ? { ...user, role: newRole } : user
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Team Management</h2>
        <Button onClick={() => setShowInviteForm(true)}>
          <UserPlus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      {/* Invite Form */}
      {showInviteForm && (
        <Card>
          <CardHeader>
            <CardTitle>Invite New Member</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={newMember.name}
                  onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={newMember.email}
                  onChange={(e) => setNewMember(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={newMember.role}
                  onValueChange={(value: TeamMember['role']) => 
                    setNewMember(prev => ({ ...prev, role: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="Editor">Editor</SelectItem>
                    <SelectItem value="Viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleInvite} disabled={!newMember.name || !newMember.email}>
                Send Invitation
              </Button>
              <Button variant="outline" onClick={() => setShowInviteForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Team Members ({users.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <Avatar>
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-muted-foreground flex items-center">
                    <Mail className="w-3 h-3 mr-1" />
                    {user.email}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last active: {user.lastActive}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Select
                  value={user.role}
                  onValueChange={(value: TeamMember['role']) => changeRole(user.id, value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="Editor">Editor</SelectItem>
                    <SelectItem value="Viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
                <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                  {user.status}
                </Badge>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => removeMember(user.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default TeamManagement;


