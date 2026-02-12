
import React, { useState } from 'react';
import { Project, Genre, DraftType, GenerationState } from '../types';
import Sidebar from '../components/Sidebar';
import StoryInput from '../components/StoryInput';
import ProjectViewer from '../components/ProjectViewer';
import Loader from '../components/Loader';

interface Props {
  user: string;
  projects: Project[];
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  onGenerate: (story: string, genre: Genre, draft: DraftType) => void;
  onDelete: (id: string) => void;
  loading: GenerationState;
  onLogout: () => void;
}

const Dashboard: React.FC<Props> = ({ 
  user, 
  projects, 
  activeProjectId, 
  setActiveProjectId, 
  onGenerate, 
  onDelete,
  loading,
  onLogout
}) => {
  const activeProject = projects.find(p => p.id === activeProjectId);
  const [showInput, setShowInput] = useState(!activeProjectId);

  const handleNewProject = () => {
    setActiveProjectId(null);
    setShowInput(true);
  };

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    setShowInput(false);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        projects={projects} 
        activeId={activeProjectId} 
        onSelect={handleSelectProject} 
        onNew={handleNewProject}
        onDelete={onDelete}
        user={user}
        onLogout={onLogout}
      />
      
      <main className="flex-1 overflow-y-auto bg-neutral-950/40 backdrop-blur-sm relative">
        {loading.isGenerating && <Loader {...loading} />}
        
        <div className="p-8 max-w-7xl mx-auto">
          {showInput ? (
            <StoryInput onGenerate={onGenerate} />
          ) : activeProject ? (
            <ProjectViewer project={activeProject} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 opacity-40">
              <div className="w-20 h-20 border-2 border-dashed border-white rounded-full flex items-center justify-center mb-6">
                 <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                 </svg>
              </div>
              <h2 className="text-2xl font-serif">Start a new project</h2>
              <p className="mt-2">Click the button in the sidebar or below</p>
              <button onClick={handleNewProject} className="mt-6 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/20 transition-all">New Screenplay</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
