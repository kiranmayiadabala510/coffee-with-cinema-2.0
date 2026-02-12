
import React, { useState, useEffect } from 'react';
import { Project, Genre, DraftType, GenerationState } from './types';
import LandingPage from './views/LandingPage';
import Dashboard from './views/Dashboard';
import { gemini } from './services/geminiService';

const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(localStorage.getItem('cc_user'));
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [loading, setLoading] = useState<GenerationState>({ isGenerating: false, step: '', progress: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('cc_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cc_projects', JSON.stringify(projects));
  }, [projects]);

  const handleLogin = (username: string) => {
    setUser(username);
    localStorage.setItem('cc_user', username);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cc_user');
    setCurrentView('landing');
  };

  const generateProject = async (storyline: string, genre: Genre, draftType: DraftType) => {
    if (!user) return;

    try {
      setLoading({ isGenerating: true, step: 'Drafting Screenplay & Package...', progress: 20 });
      const pkg = await gemini.generateProductionPackage(storyline, genre, draftType);
      
      setLoading({ isGenerating: true, step: 'Visualizing Storyboards...', progress: 50 });
      const storyboardImages: string[] = [];
      if (pkg.scenes) {
        for (let i = 0; i < pkg.scenes.length; i++) {
          try {
            const img = await gemini.generateStoryboardImage(pkg.scenes[i].visualPrompt);
            storyboardImages.push(img);
          } catch (e) {
            console.error("Img gen failed for scene", i);
          }
        }
      }

      setLoading({ isGenerating: true, step: 'Synthesizing Narration...', progress: 80 });
      let narrationAudio = "";
      try {
        if (pkg.screenplay) {
          narrationAudio = await gemini.generateSpeech(pkg.screenplay);
        }
      } catch (e) {
        console.error("Audio gen failed", e);
      }

      const newProject: Project = {
        id: Math.random().toString(36).substr(2, 9),
        username: user,
        title: pkg.title || "Untitled Cinematic",
        storyline,
        genre,
        draftType,
        screenplay: pkg.screenplay || "",
        characters: pkg.characters || [],
        soundDesign: pkg.soundDesign || "",
        scenes: pkg.scenes || [],
        storyboardImages,
        narrationAudio,
        variations: pkg.variations || [],
        timestamp: Date.now()
      };

      setProjects(prev => [newProject, ...prev]);
      setActiveProjectId(newProject.id);
      setLoading({ isGenerating: false, step: '', progress: 100 });
    } catch (error) {
      console.error(error);
      alert("Something went wrong during generation. Please try again.");
      setLoading({ isGenerating: false, step: '', progress: 0 });
    }
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (activeProjectId === id) setActiveProjectId(null);
  };

  if (currentView === 'landing' && !user) {
    return <LandingPage onStart={handleLogin} />;
  }

  return (
    <Dashboard 
      user={user || 'Guest'} 
      projects={projects}
      activeProjectId={activeProjectId}
      setActiveProjectId={setActiveProjectId}
      onGenerate={generateProject}
      onDelete={deleteProject}
      loading={loading}
      onLogout={handleLogout}
    />
  );
};

export default App;
