import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Download, DollarSign, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

interface Invoice {
  id: string;
  number: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  date: string;
  dueDate: string;
}

const invoices: Invoice[] = [
  {
    id: '1',
    number: 'INV-2025-0007',
    amount: 49.00,
    status: 'paid',
    date: '2025-01-01',
    dueDate: '2025-01-31'
  },
  {
    id: '2',
    number: 'INV-2025-0006',
    amount: 49.00,
    status: 'paid',
    date: '2024-12-01',
    dueDate: '2024-12-31'
  }
];

export function Billing() {
  const [paymentMethod, setPaymentMethod] = useState({
    cardNumber: '**** **** **** 4242',
    expiry: '08/28',
    cvc: '***',
    name: 'John Doe'
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const { toast } = useToast();

  const updatePaymentMethod = () => {
    if (!paymentMethod.cardNumber || !paymentMethod.expiry || !paymentMethod.cvc || !paymentMethod.name) {
      toast({
        title: "Missing Information",
        description: "Please fill in all payment method fields.",
        variant: "destructive"
      });
      return;
    }

    setIsUpdating(true);
    
    // Simulate payment method update
    setTimeout(() => {
      setIsUpdating(false);
      setShowPaymentForm(false);
      toast({
        title: "Payment Method Updated",
        description: "Your payment method has been updated successfully.",
      });
    }, 2000);
  };

  const downloadInvoice = (invoice: Invoice) => {
    toast({
      title: "Download Started",
      description: `${invoice.number} is being downloaded.`,
    });
    
    // Simulate download
    setTimeout(() => {
      toast({
        title: "Download Complete",
        description: `${invoice.number} has been downloaded successfully.`,
      });
    }, 1500);
  };

  const getStatusBadge = (status: Invoice['status']) => {
    switch (status) {
      case 'paid':
        return <Badge variant="outline" className="text-green-600">Paid</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Billing</h2>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Current Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <div className="font-medium">Pro Plan</div>
            <div className="text-sm text-muted-foreground">$49/month • 5 users</div>
            <div className="text-xs text-muted-foreground mt-1">Next billing: February 1, 2025</div>
          </div>
          <Button variant="outline">Change Plan</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Method
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showPaymentForm ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-8 h-8 text-blue-500" />
                <div>
                  <div className="font-medium">{paymentMethod.cardNumber}</div>
                  <div className="text-sm text-muted-foreground">Expires {paymentMethod.expiry}</div>
                </div>
              </div>
              <Button variant="outline" onClick={() => setShowPaymentForm(true)}>
                Update Payment Method
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Cardholder Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe"
                  value={paymentMethod.name}
                  onChange={(e) => setPaymentMethod(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="card">Card Number</Label>
                <Input 
                  id="card" 
                  placeholder="**** **** **** 4242"
                  value={paymentMethod.cardNumber}
                  onChange={(e) => setPaymentMethod(prev => ({ ...prev, cardNumber: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input 
                  id="expiry" 
                  placeholder="08/28"
                  value={paymentMethod.expiry}
                  onChange={(e) => setPaymentMethod(prev => ({ ...prev, expiry: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input 
                  id="cvc" 
                  placeholder="***"
                  value={paymentMethod.cvc}
                  onChange={(e) => setPaymentMethod(prev => ({ ...prev, cvc: e.target.value }))}
                />
              </div>
              <div className="flex space-x-2 sm:col-span-2">
                <Button 
                  onClick={updatePaymentMethod} 
                  disabled={isUpdating}
                >
                  {isUpdating ? 'Updating...' : 'Update Payment Method'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowPaymentForm(false)}
                  disabled={isUpdating}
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
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="flex items-center justify-between rounded-md border p-3">
              <div className="flex items-center space-x-3">
                <div>
                  <div className="font-medium text-sm">{invoice.number}</div>
                  <div className="text-xs text-muted-foreground">
                    ${invoice.amount.toFixed(2)} • {invoice.date}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusBadge(invoice.status)}
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => downloadInvoice(invoice)}
                >
                  <Download className="w-3 h-3 mr-1" />
                  Download PDF
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default Billing;


