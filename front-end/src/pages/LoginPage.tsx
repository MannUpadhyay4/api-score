import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, UserRole } from '@/store/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const mockUsers = [
  { email: 'faculty@juit.ac.in', password: 'password', role: 'Faculty' },
  { email: 'hod@juit.ac.in', password: 'password', role: 'HOD' },
  { email: 'dean@juit.ac.in', password: 'password', role: 'Dean' },
  { email: 'vc@juit.ac.in', password: 'password', role: 'VC' },
];

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setRole = useAuthStore((state) => state.setRole);
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = mockUsers.find((u) => u.email === email && u.password === password);
    if (user) {
      setRole(user.role as UserRole);
      if (user.role === 'Faculty') {
        navigate('/');
      } else {
        navigate('/review');
      }
      toast.success(`Logged in as ${user.role}`);
    } else {
      toast.error('Invalid email or password');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="email@juit.ac.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button onClick={handleLogin} className="w-full">
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
