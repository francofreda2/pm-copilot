import React, { useState, useEffect } from 'react';
import ProjectForm from './components/ProjectForm';
import ProposalResult from './components/ProposalResult';
import HistorySidebar from './components/HistorySidebar';
import { ProjectInput, ProjectProposal, HistoryRecord } from './types';
import { LayoutDashboard, Menu, X } from 'lucide-react';
import { generateProposal } from './services/geminiService';

export default function App() {
  const [proposal, setProposal] = useState<ProjectProposal | null>(null);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Cargar historial desde localStorage al iniciar
  useEffect(() => {
    const savedHistory = localStorage.getItem('pm_copilot_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Error parsing history from localStorage', e);
      }
    }
  }, []);

  // Guardar historial en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('pm_copilot_history', JSON.stringify(history));
  }, [history]);

  const handleGenerate = async (input: ProjectInput) => {
    setIsLoading(true);
    setError(null);
    setSelectedHistoryId(undefined);
    
    try {
      const generatedProposal = await generateProposal(input);
      setProposal(generatedProposal);
      
      // Crear registro para el historial
      const newRecord: HistoryRecord = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        createdAt: new Date().toISOString(),
        input: input,
        output: generatedProposal
      };
      
      // Actualizar historial localmente
      setHistory(prev => [newRecord, ...prev]);
      setSelectedHistoryId(newRecord.id);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (record: HistoryRecord) => {
    setProposal(record.output);
    setSelectedHistoryId(record.id);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 flex flex-col">
      {/* Navbar */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 -ml-2 text-zinc-500 hover:bg-zinc-100 rounded-lg"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900">PM Copilot</h1>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        
        {/* Sidebar (Historial) */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-10 w-72 bg-white lg:bg-transparent border-r lg:border-none border-zinc-200 p-6 lg:p-0 transform transition-transform duration-200 ease-in-out
          ${isSidebarOpen ? 'translate-x-0 mt-16 lg:mt-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto pr-2 custom-scrollbar">
            <HistorySidebar 
              history={history} 
              onSelect={handleSelectHistory} 
              selectedId={selectedHistoryId} 
            />
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-zinc-900/20 z-0 lg:hidden mt-16"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Area */}
        <main className="flex-1 min-w-0">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* Form */}
            <div className="xl:col-span-4">
              <div className="sticky top-24">
                <ProjectForm onSubmit={handleGenerate} isLoading={isLoading} />
                
                {error && (
                  <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100 text-sm">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {/* Results */}
            <div className="xl:col-span-8">
              {proposal ? (
                <ProposalResult proposal={proposal} />
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-zinc-200 border-dashed">
                  <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mb-4">
                    <LayoutDashboard className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h3 className="text-lg font-medium text-zinc-900 mb-2">Ningún proyecto generado</h3>
                  <p className="text-zinc-500 max-w-sm">
                    Completa el formulario de la izquierda con los detalles de tu proyecto para que PM Copilot genere los artefactos.
                  </p>
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
