import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return;
    
    setIsAnalyzing(true);
    setTimeout(() => {
      setResults({
        score: 82,
        missingSkills: ['Docker', 'AWS', 'GraphQL', 'TypeScript'],
        improvements: [
          'Add quantifiable metrics to your experience section (e.g., "Increased performance by 20%").',
          'Include a brief professional summary at the top.',
          'Format dates consistently.'
        ],
        role: 'Full Stack Developer'
      });
      
      // Update stats in backend
      try {
        const token = localStorage.getItem('token');
        if (token) {
          import('axios').then(axios => {
            axios.default.post('http://localhost:5000/api/auth/stats/set', 
              { field: 'resumeScore', value: 82 }, 
              { headers: { 'Authorization': `Bearer ${token}` } }
            ).catch(console.error);
          });
        }
      } catch(e) {}
      
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">AI Resume Analyzer</h1>
        <p className="text-muted-foreground">Upload your resume to get an ATS score, skill gaps, and AI-driven improvements.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-dashed border-2 border-border hover:border-brand-500/50 transition-colors bg-card/40">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6">
                <UploadCloud size={32} className="text-brand-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Upload Resume</h3>
              <p className="text-sm text-muted-foreground mb-8">PDF or DOCX (Max 5MB)</p>
              
              <input 
                type="file" 
                accept=".pdf,.docx" 
                className="hidden" 
                id="resume-upload"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <label 
                htmlFor="resume-upload" 
                className="cursor-pointer bg-secondary hover:bg-secondary/80 border border-border px-6 py-2.5 rounded-md text-sm font-medium transition-all w-full"
              >
                {file ? file.name : 'Select File'}
              </label>

              <Button 
                onClick={handleUpload}
                disabled={!file || isAnalyzing}
                variant="brand"
                className="w-full mt-4"
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {results ? (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-card/40">
                  <CardContent className="p-6 flex items-center gap-6">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path className="text-secondary stroke-current" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="text-brand-500 stroke-current" strokeWidth="3" strokeDasharray={`${results.score}, 100`} fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <span className="absolute text-xl font-bold">{results.score}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">ATS Match Score</h3>
                      <p className="text-sm text-muted-foreground">Good, but has room to grow.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-card/40">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Predicted Role</h3>
                    <p className="text-2xl font-bold text-foreground">{results.role}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-card/40">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle className="text-emerald-500" size={20} /> Suggested Improvements</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-4">
                      {results.improvements.map((imp, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-muted-foreground bg-secondary/30 p-4 rounded-lg border border-border">
                          <span className="text-brand-500 shrink-0">•</span> {imp}
                        </li>
                      ))}
                    </ul>
                 </CardContent>
              </Card>

              <Card className="bg-card/40">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2"><AlertCircle className="text-yellow-500" size={20} /> Missing Keywords</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {results.missingSkills.map(skill => (
                        <span key={skill} className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1 rounded-md text-sm font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                 </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card className="h-full bg-card/20 border-dashed flex flex-col items-center justify-center p-12 text-muted-foreground">
              <FileText size={48} className="mb-4 opacity-50" />
              <p>Upload a resume to see detailed AI analysis.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
