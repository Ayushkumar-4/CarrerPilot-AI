import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Sparkles, BrainCircuit, Code, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function LandingPage() {
  const features = [
    { title: "AI Resume Analysis", desc: "Get an instant ATS score and actionable improvements to bypass resume filters.", icon: <Sparkles className="text-brand-500" /> },
    { title: "Mock Interviews", desc: "Practice with our real-time voice AI interviewer tailored to your target role.", icon: <BrainCircuit className="text-brand-500" /> },
    { title: "Custom Roadmaps", desc: "Generate a weekly learning plan based on your current skills and dream company.", icon: <Code className="text-brand-500" /> },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-brand-500/30 font-sans relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <nav className="w-full flex justify-between items-center px-8 py-6 max-w-7xl mx-auto z-50">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-brand-600 to-blue-400 p-1.5 rounded-lg">
            <Rocket className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">AscendAI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sign In</Link>
          <Link to="/signup">
            <Button variant="brand" className="rounded-full px-6">Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 pt-32 pb-20 flex flex-col items-center text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium mb-8"
        >
          <Sparkles size={14} />
          <span>Introducing AscendAI Copilot</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-[1.1]"
        >
          Your AI-Powered Career Mentor for <span className="text-gradient-brand">Landing Top Tech Jobs</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          Elevate your career trajectory with personalized resume reviews, real-time mock interviews, and tailored learning roadmaps.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link to="/signup">
            <Button variant="brand" size="lg" className="rounded-full px-8 h-12 text-base group">
              Start for free
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base bg-secondary/50">
            View demo
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 w-full max-w-5xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
          <div className="rounded-xl border border-border bg-card/50 overflow-hidden shadow-2xl p-2 relative before:absolute before:inset-0 before:bg-gradient-to-b before:from-brand-500/20 before:to-transparent before:opacity-50">
            <div className="rounded-lg bg-background border border-border h-[400px] md:h-[600px] w-full flex items-center justify-center relative overflow-hidden">
               <div className="absolute top-4 left-4 right-4 flex gap-4">
                  <div className="w-64 h-full bg-secondary/50 rounded-md p-4 hidden md:block">
                     <div className="h-4 w-20 bg-muted rounded mb-4" />
                     <div className="space-y-2">
                       <div className="h-8 w-full bg-muted rounded" />
                       <div className="h-8 w-full bg-muted/50 rounded" />
                       <div className="h-8 w-full bg-muted/50 rounded" />
                     </div>
                  </div>
                  <div className="flex-1 space-y-4">
                     <div className="h-20 w-full bg-secondary/50 rounded-md" />
                     <div className="flex gap-4">
                        <div className="h-40 flex-1 bg-secondary/50 rounded-md" />
                        <div className="h-40 flex-1 bg-secondary/50 rounded-md" />
                     </div>
                     <div className="h-64 w-full bg-secondary/50 rounded-md" />
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </main>

      <section className="py-24 border-t border-border bg-background relative z-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Built for the modern professional</h2>
            <p className="text-muted-foreground text-lg">Everything you need to accelerate your career in one unified platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="bg-card/50 border-border hover:border-brand-500/50 transition-colors group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
