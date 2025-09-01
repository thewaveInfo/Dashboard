import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to login page
    navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen gradient-dashboard flex items-center justify-center">
      <div className="text-center">
        <div className="mx-auto w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-elegant mb-6">
          <TrendingUp className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-gradient mb-4">TheWaveInfoTech</h1>
        <p className="text-xl text-muted-foreground">AI Predictive Analytics Dashboard</p>
        <div className="mt-8 text-sm text-muted-foreground">
          Redirecting to login...
        </div>
      </div>
    </div>
  );
};

export default Index;
