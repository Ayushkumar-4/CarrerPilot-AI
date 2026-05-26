import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Award, BrainCircuit, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import axios from 'axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [realStats, setRealStats] = useState({
    resumeScore: 0,
    interviews: 0,
    roadmapProgress: 0,
    aiChats: 0
  });

  useEffect(() => {
    const fetchProfileData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // Fetch actual user from backend
        const res = await axios.get('http://localhost:5000/api/auth/profile', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        // Use the exact name stored in the database!
        setUserName(res.data.name);
        
        // Load stats from the database for this specific user
        const userStats = res.data.stats || {
          resumeScore: 0,
          interviews: 0,
          roadmapProgress: 0,
          aiChats: 0
        };
        
        setRealStats(userStats);
      } catch (err) {
        console.error(err);
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        navigate('/login');
      }
    };

    fetchProfileData();
  }, [navigate]);

  const stats = [
    { title: 'Resume Score', value: realStats.resumeScore.toString(), icon: <Award className="text-brand-500" size={20} />, trend: '+5' },
    { title: 'Interviews', value: realStats.interviews.toString(), icon: <Target className="text-brand-500" size={20} />, trend: '+1' },
    { title: 'Roadmap', value: realStats.roadmapProgress.toString() + '%', icon: <TrendingUp className="text-brand-500" size={20} />, trend: '+5%' },
    { title: 'AI Chats', value: realStats.aiChats.toString(), icon: <BrainCircuit className="text-brand-500" size={20} />, trend: '+2' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="flex justify-between items-end mb-8">
        <div>
           <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome, {userName || 'Loading...'}</h1>
           <p className="text-muted-foreground">Monitor your career progression and AI insights.</p>
        </div>
        <Button variant="brand" className="hidden sm:flex" onClick={() => navigate('/interview')}>
           New Mock Interview
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
          >
             <Card>
                <CardContent className="p-6">
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-secondary rounded-md">
                         {stat.icon}
                      </div>
                      <span className="flex items-center text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">
                         {stat.trend} <ArrowUpRight size={12} className="ml-1" />
                      </span>
                   </div>
                   <div>
                      <h3 className="text-muted-foreground font-medium text-sm mb-1">{stat.title}</h3>
                      <div className="text-3xl font-bold">{stat.value}</div>
                   </div>
                </CardContent>
             </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <Card className="lg:col-span-2">
          <CardHeader>
             <CardTitle>Learning Roadmap Progress</CardTitle>
             <CardDescription>Your current objectives for the "Frontend Engineer" path.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-foreground">Advanced React Patterns</span>
                <span className="text-brand-400">{realStats.roadmapProgress}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div className="bg-brand-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${realStats.roadmapProgress}%` }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-foreground">System Design Basics</span>
                <span className="text-muted-foreground">0%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div className="bg-brand-500 h-2 rounded-full transition-all duration-1000" style={{ width: '0%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
           <CardHeader>
              <CardTitle>AI Insights</CardTitle>
              <CardDescription>Actionable advice</CardDescription>
           </CardHeader>
           <CardContent>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">Practice a Mock Interview for <span className="text-foreground font-medium">Frontend Developer</span> to improve your confidence score.</p>
                </li>
                <li className="flex gap-3 items-start border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">Your resume lacks the <span className="text-foreground font-medium">Docker</span> keyword which appears in 70% of targeted jobs.</p>
                </li>
              </ul>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
