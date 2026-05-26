import React, { useState } from 'react';
import { User, Bell, Shield, Key } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Settings saved successfully!');
    }, 800);
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: <User size={16} /> },
    { id: 'notifications', name: 'Notifications', icon: <Bell size={16} /> },
    { id: 'privacy', name: 'Privacy', icon: <Shield size={16} /> },
    { id: 'api_keys', name: 'API Keys', icon: <Key size={16} /> },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your profile, preferences, and security.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-64 space-y-1">
          {tabs.map(tab => (
            <Button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              variant={activeTab === tab.id ? "secondary" : "ghost"} 
              className={`w-full justify-start font-medium ${activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <div className="mr-2">{tab.icon}</div>
              {tab.name}
            </Button>
          ))}
        </div>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                 <CardTitle>Profile Information</CardTitle>
                 <CardDescription>Update your personal details here.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={handleSave}>
                  <div className="flex items-center gap-6 pb-6 border-b border-border">
                    <div className="w-20 h-20 bg-gradient-to-br from-brand-600 to-blue-400 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      JD
                    </div>
                    <Button type="button" variant="outline">Change Avatar</Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">First Name</label>
                      <Input defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Last Name</label>
                      <Input defaultValue="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input defaultValue="john.doe@example.com" disabled className="bg-secondary/50 text-muted-foreground cursor-not-allowed" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Career Goal</label>
                    <Input defaultValue="Senior Full Stack Developer" />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button type="submit" variant="brand" disabled={isSaving}>
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                 <CardTitle>Notifications</CardTitle>
                 <CardDescription>Manage how we contact you.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Email Alerts</p>
                      <p className="text-xs text-muted-foreground">Receive weekly roadmap progress.</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Marketing Emails</p>
                      <p className="text-xs text-muted-foreground">Receive offers and new feature announcements.</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                  <div className="pt-4">
                     <Button onClick={handleSave} variant="brand" disabled={isSaving}>
                       {isSaving ? 'Saving...' : 'Save Changes'}
                     </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'privacy' && (
            <Card>
              <CardHeader>
                 <CardTitle>Privacy & Security</CardTitle>
                 <CardDescription>Control your data and account security.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSave} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Current Password</label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">New Password</label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <Button type="submit" variant="brand" disabled={isSaving}>
                    {isSaving ? 'Updating...' : 'Update Password'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === 'api_keys' && (
            <Card>
              <CardHeader>
                 <CardTitle>API Keys</CardTitle>
                 <CardDescription>Manage your third-party integrations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">OpenAI API Key</label>
                  <Input type="password" placeholder="sk-..." defaultValue="sk-1234567890abcdef" />
                  <p className="text-xs text-muted-foreground mt-1">Used for custom mentor responses and mock interviews.</p>
                </div>
                <Button onClick={handleSave} variant="brand" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Keys'}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
