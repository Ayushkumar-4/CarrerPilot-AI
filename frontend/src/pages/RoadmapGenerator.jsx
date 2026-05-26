import React, { useState } from 'react';
import { Map as MapIcon, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export default function RoadmapGenerator() {
  const [generated, setGenerated] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    setGenerated(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">AI Roadmap Generator</h1>
        <p className="text-muted-foreground">Generate a personalized weekly learning plan to land your dream job.</p>
      </header>

      {!generated ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
          <Card>
             <CardHeader>
                <CardTitle>Build Your Path</CardTitle>
                <CardDescription>Tell us where you are and where you want to be.</CardDescription>
             </CardHeader>
             <CardContent>
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Current Skills</label>
                    <Input placeholder="e.g. HTML, CSS, JavaScript" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Target Role</label>
                    <Input placeholder="e.g. Frontend Engineer at Google" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Time Available</label>
                    <select className="w-full bg-transparent border border-input rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-ring focus:outline-none" required>
                      <option className="bg-background text-foreground">1 Month (Intense)</option>
                      <option className="bg-background text-foreground">3 Months (Balanced)</option>
                      <option className="bg-background text-foreground">6 Months (Relaxed)</option>
                    </select>
                  </div>
                  <Button type="submit" variant="brand" className="w-full">
                    <Sparkles size={16} className="mr-2" /> Generate My Roadmap
                  </Button>
                </form>
             </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          <div className="flex justify-between items-center bg-card border border-border p-6 rounded-xl">
            <div>
              <h2 className="text-xl font-bold mb-1">Frontend Engineer at Google Roadmap</h2>
              <p className="text-sm text-brand-500">3 Months Plan based on your skills</p>
            </div>
            <Button onClick={() => setGenerated(false)} variant="outline">
              Regenerate
            </Button>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-border">
            {[1, 2, 3, 4].map((week) => (
              <div key={week} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-card text-muted-foreground shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-bold text-sm shadow">
                  {week}
                </div>
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:border-brand-500/50 transition-colors">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2 text-foreground">Week {week}: {['Advanced React Concepts', 'Performance Optimization', 'System Design Foundations', 'DSA & Interview Prep'][week-1]}</h3>
                    <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                      <li>Deep dive into specific topics.</li>
                      <li>Build a relevant mini-project.</li>
                      <li>Solve 5 LeetCode problems.</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
