import React, { useState, useRef, useEffect } from 'react';
import { Mic, Video, Play, Square, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function MockInterview() {
  const [sessionState, setSessionState] = useState('idle');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  const questions = [
    "Tell me about a time you had to optimize a complex application.",
    "Explain the event loop in Node.js and how it handles asynchronous operations.",
    "How do you approach designing a scalable database schema?"
  ];

  const startSession = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      setSessionState('active');
    } catch (err) {
      console.error(err);
      alert("Please allow camera and microphone access to start the mock interview.");
    }
  };

  const endSession = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    
    // Update stats in backend to reflect we did an interview
    try {
      const token = localStorage.getItem('token');
      if (token) {
        // Just fire and forget
        import('axios').then(axios => {
          axios.default.post('http://localhost:5000/api/auth/stats/increment', { field: 'interviews' }, {
            headers: { 'Authorization': `Bearer ${token}` }
          }).catch(console.error);
        });
      }
    } catch(e) {}

    setSessionState('finished');
  };
  
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      endSession();
    }
  };

  useEffect(() => {
    if (sessionState === 'active' && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [sessionState, stream]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 h-full flex flex-col animate-fade-in-up">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">AI Mock Interview</h1>
        <p className="text-muted-foreground">Practice behavioral and technical questions with real-time AI feedback.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        <Card className="lg:col-span-2 flex flex-col overflow-hidden border-border bg-card/40">
          <div className="flex-1 relative bg-[#0a0a0a] flex items-center justify-center m-2 rounded-lg border border-border/50 overflow-hidden">
            
            {sessionState === 'active' && (
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
            )}

            {sessionState === 'active' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-black/40">
                <div className="w-24 h-24 rounded-full border border-brand-500/30 flex items-center justify-center bg-brand-500/20 animate-pulse mb-8 backdrop-blur-sm">
                  <Mic size={32} className="text-brand-500 drop-shadow-md" />
                </div>
                <h2 className="text-2xl font-semibold text-center max-w-xl text-white leading-relaxed drop-shadow-lg">
                  "{questions[currentQuestion]}"
                </h2>
                <div className="absolute bottom-8 flex gap-4">
                  <Button onClick={nextQuestion} variant="brand" className="px-6 rounded-full shadow-lg">
                    Next Question
                  </Button>
                  <Button onClick={endSession} variant="destructive" className="px-6 rounded-full flex items-center gap-2 bg-red-500/80 text-white border-0 hover:bg-red-600 shadow-lg">
                    <Square size={14} /> End Interview
                  </Button>
                </div>
              </div>
            ) : sessionState === 'finished' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-background/50 backdrop-blur-sm">
                <Award size={48} className="text-emerald-500 mb-6" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Interview Complete!</h2>
                <p className="text-muted-foreground max-w-sm mb-8">Your responses are being analyzed. The AI will generate a detailed performance report shortly.</p>
                <Button onClick={() => { setSessionState('idle'); setCurrentQuestion(0); }} variant="outline" className="rounded-full">
                  Start New Session
                </Button>
              </div>
            ) : (
              <div className="text-center p-8 z-10">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Video size={32} className="text-muted-foreground" />
                </div>
                <h2 className="text-lg font-medium text-foreground mb-6">Camera and Microphone Ready</h2>
                <Button onClick={startSession} variant="brand" className="px-8 rounded-full flex items-center gap-2">
                  <Play size={16} /> Start Interview
                </Button>
              </div>
            )}
          </div>
        </Card>

        <Card className="h-fit">
          <CardHeader>
             <CardTitle>Session Settings</CardTitle>
             <CardDescription>Configure your mock interview parameters.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</label>
              <select className="w-full bg-secondary border border-border rounded-md p-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-brand-500">
                <option>Full Stack Developer</option>
                <option>Frontend Engineer</option>
                <option>Backend Engineer</option>
                <option>AI/ML Engineer</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Difficulty</label>
              <select className="w-full bg-secondary border border-border rounded-md p-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-brand-500">
                <option>Intermediate</option>
                <option>Beginner</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="pt-6 border-t border-border space-y-3">
              <h3 className="text-sm font-semibold text-foreground">Diagnostics</h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className={`w-2 h-2 rounded-full ${sessionState === 'active' ? 'bg-red-500 animate-pulse' : 'bg-muted'}`} />
                Recording Status
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                AI Analysis Engine
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
