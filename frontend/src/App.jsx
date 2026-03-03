import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Team, CallToAction } from './components/ComponentLibrary';
import { Stats, HeroModern, PricingTable, ChatInterface, Timeline, Testimonials, FAQ, Steps, Carousel, Drawer } from './components/SaaS_Kit';
import ChessGame from './components/ChessGame';

// --- DUMMY COMPONENTS ---
const Navbar = () => (
  <nav className="w-full flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 text-slate-200">
    <div className="font-bold text-emerald-400 text-xl">MyApp</div>
    <div className="flex gap-4"><a href="#" className="hover:text-emerald-400">Home</a><a href="#" className="hover:text-emerald-400">About</a></div>
  </nav>
);

const Hero = () => (
  <header className="w-full p-20 bg-slate-950 flex flex-col items-center justify-center text-center">
    <h1 className="text-5xl font-extrabold text-white mb-6">Welcome to Wednesday AI - LIVE</h1>
    <p className="text-lg text-slate-400 max-w-2xl mb-8">Build beautiful UI dynamically using our new AI component assembler.</p>
    <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-8 rounded-full">Get Started</button>
  </header>
);

const Features = () => (
  <section className="w-full p-16 bg-slate-900 border-y border-slate-800">
    <h2 className="text-3xl font-bold text-center text-white mb-12">Amazing Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <div className="bg-slate-800 p-8 rounded-2xl"><h3 className="text-emerald-400 font-bold mb-2">Fast</h3><p className="text-slate-400">Lightning quick deployment.</p></div>
      <div className="bg-slate-800 p-8 rounded-2xl"><h3 className="text-emerald-400 font-bold mb-2">Secure</h3><p className="text-slate-400">Your data is safe with us.</p></div>
      <div className="bg-slate-800 p-8 rounded-2xl"><h3 className="text-emerald-400 font-bold mb-2">Smart</h3><p className="text-slate-400">AI powered features.</p></div>
    </div>
  </section>
);

const Pricing = () => (
  <section className="w-full p-16 bg-slate-950 flex flex-col items-center">
    <h2 className="text-3xl font-bold text-white mb-10">Pricing Plans</h2>
    <div className="bg-slate-800 p-10 rounded-3xl w-80 text-center border-t-4 border-emerald-500">
      <h3 className="text-2xl font-bold text-white mb-4">Pro Plan</h3>
      <div className="text-4xl font-extrabold text-emerald-400 mb-6">$29<span className="text-lg text-slate-500">/mo</span></div>
      <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl">Subscribe</button>
    </div>
  </section>
);

const LoginForm = () => (
  <div className="w-full p-20 bg-slate-900 flex justify-center items-center">
    <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 w-96 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Login</h2>
      <input type="text" placeholder="Username" className="w-full mb-4 p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-emerald-500 outline-none" />
      <input type="password" placeholder="Password" className="w-full mb-6 p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-emerald-500 outline-none" />
      <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl">Sign In</button>
    </div>
  </div>
);

const Footer = () => (
  <footer className="w-full p-6 text-center bg-slate-950 border-t border-slate-800 text-slate-500">
    <p>© 2026 Wednesday_AI Corp. All rights reserved.</p>
  </footer>
);

const Dashboard = () => (
  <div className="w-full min-h-screen bg-neutral-900 p-8 text-neutral-200">
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10 border-b border-neutral-800 pb-6">
        <h2 className="text-3xl font-light text-white tracking-wide">Admin Dashboard</h2>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-md shadow-sm transition-colors text-sm font-medium">Download Report</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 shadow-sm">
          <p className="text-sm text-neutral-400 uppercase tracking-widest mb-2">Total Users</p>
          <p className="text-4xl font-semibold text-white">8,524</p>
          <p className="text-xs text-emerald-400 mt-3 flex items-center gap-1">↑ 12% from last month</p>
        </div>
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 shadow-sm">
          <p className="text-sm text-neutral-400 uppercase tracking-widest mb-2">Revenue</p>
          <p className="text-4xl font-semibold text-white">$124,500</p>
          <p className="text-xs text-emerald-400 mt-3 flex items-center gap-1">↑ 8% from last month</p>
        </div>
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 shadow-sm">
          <p className="text-sm text-neutral-400 uppercase tracking-widest mb-2">Active Sessions</p>
          <p className="text-4xl font-semibold text-white">1,205</p>
          <p className="text-xs text-red-400 mt-3 flex items-center gap-1">↓ 3% from last month</p>
        </div>
      </div>

      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-8 shadow-sm h-96 flex flex-col items-center justify-center text-neutral-500">
        <div className="w-full flex justify-between items-end h-48 border-b border-l border-neutral-600 pl-4 pb-4 gap-2">
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[40%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[60%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[30%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[80%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[50%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[90%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[70%] rounded-t-sm transition-all duration-300"></div>
          <div className="w-1/12 bg-indigo-500/80 hover:bg-indigo-400 h-[100%] rounded-t-sm transition-all duration-300"></div>
        </div>
        <p className="mt-6 text-sm uppercase tracking-widest">Monthly Growth Chart Placeholder</p>
      </div>
    </div>
  </div>
);

const Profile = () => (
  <div className="w-full min-h-screen bg-stone-950 flex justify-center items-center p-8">
    <div className="bg-stone-900 border border-stone-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
      <div className="h-40 bg-gradient-to-r from-violet-900/60 to-fuchsia-900/60 w-full relative">
        <div className="absolute -bottom-16 left-12 w-32 h-32 rounded-full border-4 border-stone-900 bg-stone-800 flex items-center justify-center overflow-hidden shadow-lg shadow-black/50">
          <svg className="w-16 h-16 text-stone-500" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
        </div>
      </div>
      <div className="pt-20 px-12 pb-12">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-semibold text-stone-100">Jane Smith</h2>
            <p className="text-fuchsia-400 font-medium text-lg mt-1">Lead Product Designer</p>
            <p className="text-stone-400 text-sm mt-1">jane.smith@example.com</p>
          </div>
          <button className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 py-2 px-5 rounded-md font-medium text-sm transition-colors shadow-sm">
            Settings
          </button>
        </div>
        <div className="mt-8 border-t border-stone-800 pt-8">
          <h3 className="text-stone-300 font-medium mb-4 uppercase tracking-wider text-xs">Bio</h3>
          <p className="text-stone-400 leading-relaxed text-sm">
            Passionate about creating intuitive and visually stunning user interfaces. With over 8 years of experience in product design, Jane has led multiple successful redesigns for enterprise applications with a strong focus on accessibility and modern dark-themed aesthetics.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const ContactForm = () => (
  <div className="w-full min-h-screen bg-black p-8 flex justify-center items-center">
    <div className="w-full max-w-xl">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4">Get in Touch</h2>
        <p className="text-zinc-400 text-lg">Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl">
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-300 uppercase tracking-wide">Name</label>
            <input type="text" placeholder="Your name" className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded-lg p-4 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-300 uppercase tracking-wide">Email</label>
            <input type="email" placeholder="you@domain.com" className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded-lg p-4 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-300 uppercase tracking-wide">Message</label>
            <textarea placeholder="How can we help?" rows="5" className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded-lg p-4 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all resize-none"></textarea>
          </div>
          <button className="mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
);

const ComponentDirectory = { Navbar, Hero, Features, Pricing, LoginForm, Footer, Dashboard, Profile, ContactForm, Stats, FAQ, Testimonials, PricingTable, Team, Steps, HeroModern, CallToAction, ChessGame, ChatInterface, Timeline, Carousel, Drawer };


function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'

  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState(null); // Now tracks JSON array of names
  const [chatHistory, setChatHistory] = useState([]);
  const [viewMode, setViewMode] = useState('preview'); // 'preview' or 'code'
  const [savedProjects, setSavedProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null); // Tracks iterative sessions

  const handleNewProject = () => {
    setActiveProjectId(null);
    setGeneratedCode(null);
    setChatHistory([]);
    setPrompt('');
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    const url = authView === 'login' ? 'http://localhost:5000/api/login' : 'http://localhost:5000/api/register';
    try {
      const res = await axios.post(url, { email, password });
      const data = res.data;
      if (authView === 'login') {
        localStorage.setItem('token', data.token);
        setToken(data.token);
      } else {
        alert('Registration successful! Please login.');
        setAuthView('login');
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.error) {
        alert(err.response.data.error);
      } else {
        alert('An error occurred. Make sure the backend is running.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setSavedProjects([]);
    setGeneratedCode(null);
    setActiveProjectId(null);
    setChatHistory([]);
  };

  const fetchProjects = async () => {
    if (!token) return;
    try {
      const response = await axios.get("http://localhost:5000/api/projects", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      setSavedProjects(response.data);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        handleLogout();
      }
    }
  };

  useEffect(() => {
    if (token) fetchProjects();
  }, [token]);

  const handleGenerate = async () => {
    if (!prompt) return;

    setIsGenerating(true);
    setGeneratedCode(null);

    const newUserMessage = { role: "user", content: prompt };
    const updatedHistory = [...chatHistory, newUserMessage];
    setChatHistory(updatedHistory);

    try {
      const response = await axios.post("http://localhost:5000/api/chat", {
        messages: updatedHistory,
        projectId: activeProjectId,
        currentComponents: generatedCode || []
      }, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      const data = response.data;
      setGeneratedCode(data.reply);
      if (data.projectId) setActiveProjectId(data.projectId);
      fetchProjects(); // Update UI with latest saved project

      // Save as JSON string in chat history so the AI remembers the raw list it sent
      setChatHistory((prev) => [...prev, { role: "assistant", content: JSON.stringify(data.reply) }]);

    } catch (error) {
      console.error("Connection Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadCode = () => {
    if (!generatedCode || !Array.isArray(generatedCode)) return;
    const blob = new Blob([JSON.stringify(generatedCode, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "components.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportReactCode = () => {
    if (!generatedCode || !Array.isArray(generatedCode)) return;

    // De-duplicate component names for imports
    const uniqueComponents = [...new Set(generatedCode)];

    // Generate the React file string
    const reactAppCode = `import React from 'react';
import { ${uniqueComponents.join(', ')} } from './components'; // Adjust the import path as needed

export default function GeneratedApp() {
  return (
    <>
${generatedCode.map(comp => `      <${comp} />`).join('\n')}
    </>
  );
}`;

    const blob = new Blob([reactAppCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "GeneratedApp.jsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-sans p-6 text-slate-50">
        <form onSubmit={handleAuth} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-sm shadow-2xl flex flex-col gap-5">
          <div className="flex flex-col items-center gap-2 mb-2">
            <h1 className="text-3xl font-extrabold text-white text-center">Wednesday_AI</h1>
            <p className="text-slate-400 text-sm font-medium">{authView === 'login' ? 'Sign in to workspace' : 'Create new account'}</p>
          </div>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full bg-slate-800 text-white placeholder-slate-500 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-500 transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={authView === 'register' ? 6 : undefined}
            className="w-full bg-slate-800 text-white placeholder-slate-500 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-500 transition-colors"
          />
          <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            {authView === 'login' ? 'Launch Workspace' : 'Register AI Profile'}
          </button>
          <div className="text-center text-sm text-slate-400 mt-2">
            {authView === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => setAuthView(authView === 'login' ? 'register' : 'login')} className="text-emerald-400 hover:text-emerald-300 hover:underline font-semibold">
              {authView === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex font-sans">
      <div className="w-1/3 border-r border-slate-800 p-6 flex flex-col bg-slate-900/50">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-emerald-400">🧪 Wednesday_Assembler</h1>
          <button onClick={handleLogout} className="text-xs bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-red-500/50 transition-all font-medium">Logout</button>
        </div>

        <button
          onClick={handleNewProject}
          className="w-full mb-6 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500/50 text-slate-200 font-bold py-3 px-4 rounded-xl transition-all shadow-sm flex justify-center items-center gap-2"
        >
          ➕ New Project
        </button>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Assemble my site! (e.g., Give me a landing page with a hero, some features, and a footer.)"
          className="w-full h-32 bg-slate-800 text-slate-200 border border-slate-700 rounded-xl p-4 mb-4 focus:outline-none focus:border-emerald-500 resize-none transition-all"
        />

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full font-bold py-3 px-4 rounded-xl transition-colors ${isGenerating ? "bg-slate-700 text-slate-400 cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"}`}
        >
          {isGenerating ? "Assembling... 🔄" : "Build & Deploy 🚀"}
        </button>

        <div className="mt-8 flex-1 flex flex-col min-h-0">
          <h2 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider shrink-0">Swarm Activity</h2>
          {isGenerating ? (
            <div className="p-4 bg-slate-800/50 border-l-2 border-emerald-500 rounded-r-lg text-sm text-slate-300 animate-pulse mb-8 shrink-0">
              🕵️ Connecting to AI Brain...
            </div>
          ) : (
            <p className="text-slate-600 text-sm italic mb-8 shrink-0">Waiting for instructions...</p>
          )}

          <h2 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider shrink-0">Project History</h2>
          <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-2">
            {savedProjects.map((proj) => (
              <button
                key={proj._id}
                onClick={() => {
                  setGeneratedCode(proj.components);
                  setActiveProjectId(proj._id);
                }}
                className={`text-left p-3 rounded-xl border transition-all group shrink-0 ${activeProjectId === proj._id ? 'bg-slate-700 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.15)]' : 'bg-slate-800 hover:bg-slate-700 border-slate-700 hover:border-emerald-500/50'}`}
              >
                <div className="text-slate-200 text-sm font-medium truncate mb-1" title={proj.prompt}>
                  {proj.prompt}
                </div>
                <div className="text-xs text-slate-500 group-hover:text-emerald-400 font-mono">
                  {new Date(proj.createdAt).toLocaleString()}
                </div>
              </button>
            ))}
            {savedProjects.length === 0 && (
              <p className="text-slate-600 text-sm italic">No saved projects yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col w-2/3">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">🌐 Live Workspace</h2>
            <div className="flex bg-slate-800 rounded-lg p-1 ml-4 border border-slate-700">
              <button onClick={() => setViewMode('preview')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'preview' ? 'bg-slate-700 text-emerald-400 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}>Preview</button>
              <button onClick={() => setViewMode('code')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'code' ? 'bg-slate-700 text-emerald-400 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}>JSON payload</button>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportReactCode}
              disabled={!generatedCode || !Array.isArray(generatedCode) || isGenerating}
              className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${!generatedCode || !Array.isArray(generatedCode) || isGenerating ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' : 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/50 hover:border-emerald-400'}`}
            >
              Export React Code ⚛️
            </button>
            <button
              onClick={downloadCode}
              disabled={!generatedCode || !Array.isArray(generatedCode) || isGenerating}
              className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${!generatedCode || !Array.isArray(generatedCode) || isGenerating ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 hover:text-emerald-300'}`}
            >
              Download Config ⬇️
            </button>
          </div>
        </div>

        <div className="flex-1 border border-slate-800 rounded-2xl bg-slate-900 flex flex-col overflow-hidden shadow-inner p-4 overflow-y-auto">
          {isGenerating ? (
            <div className="flex items-center justify-center h-full text-emerald-400 text-lg animate-bounce">
              Assembling your components... 🏗️
            </div>
          ) : Array.isArray(generatedCode) && generatedCode.length > 0 ? (
            viewMode === 'preview' ? (
              <div className="w-full h-full bg-slate-950 rounded-xl relative z-10 overflow-x-hidden overflow-y-auto">
                {generatedCode.map((compName, idx) => {
                  const Comp = ComponentDirectory[compName];
                  if (!Comp) return <div key={idx} className="p-4 bg-red-900 text-white rounded">Unknown Component requested by AI: {compName}</div>;
                  return <Comp key={idx} />;
                })}
              </div>
            ) : (
              <pre className="w-full h-full overflow-auto p-4 text-sm text-slate-300 font-mono text-left bg-slate-950 rounded-xl border border-slate-800 shadow-inner">
                <code>{JSON.stringify(generatedCode, null, 2)}</code>
              </pre>
            )
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500">
              Your AI-selected components will render here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;