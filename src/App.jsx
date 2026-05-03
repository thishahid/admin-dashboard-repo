import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import FeedbackTable from './components/FeedbackTable';
import { LayoutDashboard, Database, LogOut } from 'lucide-react';

function App() {
  const [session, setSession] = useState(null);
  const [view, setView] = useState('dashboard'); // 'dashboard' or 'data'
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) fetchData();
  }, [session]);

  async function fetchData() {
    setLoading(true);
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setFeedback(data);
    setLoading(false);
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!session) {
    return <Login onLogin={() => setSession(supabase.auth.session())} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] font-sans">
      {/* Navbar */}
      <nav className="border-b border-surface-border bg-bg-primary/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-accent">
            <Database className="w-6 h-6" />
            <span className="font-display font-bold text-xl">Admin Panel</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-4 text-sm font-medium">
              <button 
                onClick={() => setView('dashboard')}
                className={`flex items-center gap-2 ${view === 'dashboard' ? 'text-accent' : 'text-text-muted hover:text-text-primary'}`}
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </button>
              <button 
                onClick={() => setView('data')}
                className={`flex items-center gap-2 ${view === 'data' ? 'text-accent' : 'text-text-muted hover:text-text-primary'}`}
              >
                <Database className="w-4 h-4" /> Manage Data
              </button>
            </div>
            
            <div className="h-6 w-px bg-surface-border"></div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-secondary hidden lg:inline">{session.user.email}</span>
              <button onClick={handleLogout} className="p-2 hover:bg-surface rounded-lg text-text-muted hover:text-error transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {loading ? (
          <div className="text-center py-20 text-text-muted">Loading data...</div>
        ) : (
          <>
            {view === 'dashboard' && <Dashboard data={feedback} />}
            
            {view === 'data' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-display font-bold">All Feedback</h2>
                  <span className="text-sm text-text-muted">{feedback.length} records</span>
                </div>
                <FeedbackTable feedback={feedback} onUpdate={fetchData} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;