
import React, { useState, useCallback } from 'react';
import { Settings2, Activity, Database, FlaskConical, LayoutDashboard, Layers, Filter, Menu, X, Info } from 'lucide-react';
import { MaterialVisibility, CarrierVisibility, InteractionState, Material, CarrierType } from './types';
import PlotContainer from './components/PlotContainer';
import InfoPanel from './components/InfoPanel';

const App: React.FC = () => {
  const [materialVisibility, setMaterialVisibility] = useState<MaterialVisibility>({
    Si: true,
    Ge: true,
    GaAs: true,
  });

  const [carrierVisibility, setCarrierVisibility] = useState<CarrierVisibility>({
    Electron: true,
    Hole: true,
  });

  const [interactionState, setInteractionState] = useState<InteractionState>({
    hovered: null,
    selected: null,
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'plot' | 'info'>('plot');

  const toggleMaterial = (mat: Material) => {
    setMaterialVisibility(prev => ({ ...prev, [mat]: !prev[mat] }));
  };

  const toggleCarrier = (car: CarrierType) => {
    setCarrierVisibility(prev => ({ ...prev, [car]: !prev[car] }));
  };

  const handleInteraction = useCallback((newState: Partial<InteractionState>) => {
    setInteractionState(prev => ({ ...prev, ...newState }));
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center px-4 md:px-6 justify-between shrink-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-400"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-sky-500 p-1.5 md:p-2 rounded-lg shrink-0">
              <Activity className="text-white" size={18} />
            </div>
            <div>
              <h1 className="text-sm md:text-lg font-bold tracking-tight truncate max-w-[150px] md:max-w-none">Mobility Lab</h1>
              <p className="hidden md:block text-[10px] text-slate-400 uppercase tracking-widest font-semibold text-nowrap">Scientific Visualization</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-medium text-slate-300">300.0 K</span>
          </div>
          <div className="flex lg:hidden">
            <button 
              onClick={() => setActiveTab(activeTab === 'plot' ? 'info' : 'plot')}
              className={`p-2 rounded-lg transition-colors ${activeTab === 'info' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <Info size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden relative">
        
        {/* Left Sidebar - Controls (Responsive Drawer) */}
        <aside className={`
          fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
          w-72 bg-slate-900 lg:bg-slate-900/30 border-r border-slate-800 p-6 flex flex-col gap-8 overflow-y-auto z-40
        `}>
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end">
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <section>
            <div className="flex items-center gap-2 mb-4 text-slate-400">
              <Layers size={16} />
              <h2 className="text-xs font-bold uppercase tracking-widest">Semiconductors</h2>
            </div>
            <div className="space-y-3">
              {(['Si', 'Ge', 'GaAs'] as Material[]).map(mat => (
                <label key={mat} className="flex items-center justify-between group cursor-pointer p-1 hover:bg-slate-800/50 rounded transition-colors">
                  <span className={`text-sm font-medium transition-colors ${materialVisibility[mat] ? 'text-slate-200' : 'text-slate-500'}`}>
                    {mat === 'Si' ? 'Silicon' : mat === 'Ge' ? 'Germanium' : 'Gallium Arsenide'}
                  </span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-sky-500"
                    checked={materialVisibility[mat]}
                    onChange={() => toggleMaterial(mat)}
                  />
                </label>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4 text-slate-400">
              <Filter size={16} />
              <h2 className="text-xs font-bold uppercase tracking-widest">Carrier Type</h2>
            </div>
            <div className="space-y-3">
               {(['Electron', 'Hole'] as CarrierType[]).map(car => (
                <label key={car} className="flex items-center justify-between group cursor-pointer p-1 hover:bg-slate-800/50 rounded transition-colors">
                  <span className={`text-sm font-medium transition-colors ${carrierVisibility[car] ? 'text-slate-200' : 'text-slate-500'}`}>
                    {car}s (μ{car === 'Electron' ? 'ₙ' : 'ₚ'})
                  </span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-sky-500"
                    checked={carrierVisibility[car]}
                    onChange={() => toggleCarrier(car)}
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="mt-auto border-t border-slate-800 pt-6">
            <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2 text-sky-400">
                <FlaskConical size={14} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Constants</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                Boltzmann: k = 8.617e-5 eV/K<br/>
                Effective Mass: m* varies<br/>
                Lattice: {interactionState.hovered?.material || 'Default'}
              </p>
            </div>
          </section>
        </aside>

        {/* Backdrop for mobile menu */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/60 z-30 lg:hidden" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Center - Plot Area */}
        <section className={`flex-1 relative flex flex-col bg-slate-950 transition-opacity duration-300 ${activeTab === 'info' ? 'opacity-0 absolute lg:opacity-100 lg:relative' : 'opacity-100 relative'}`}>
          <div className="absolute top-4 left-6 z-10 hidden sm:flex gap-2 pointer-events-none">
            <span className="bg-slate-900/80 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-slate-400 border border-slate-800 uppercase tracking-widest">Log-Log</span>
            <span className="bg-slate-900/80 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-slate-400 border border-slate-800 uppercase tracking-widest">300K</span>
          </div>
          <div className="flex-1 w-full h-full">
             <PlotContainer 
               materialVisibility={materialVisibility} 
               carrierVisibility={carrierVisibility} 
               onInteraction={handleInteraction}
             />
          </div>
        </section>

        {/* Right Sidebar - Info Panel (Responsive Switch) */}
        <aside className={`
          ${activeTab === 'info' ? 'flex w-full' : 'hidden'} 
          lg:flex lg:w-72 xl:w-80 bg-slate-900/30 border-l border-slate-800 p-4 md:p-6 overflow-y-auto
        `}>
          <div className="w-full">
            <div className="lg:hidden flex items-center justify-between mb-6">
               <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Inspection Data</h2>
               <button onClick={() => setActiveTab('plot')} className="p-2 bg-slate-800 rounded-lg">
                 <X size={18} />
               </button>
            </div>
            <InfoPanel state={interactionState} />
          </div>
        </aside>
      </main>

      {/* Footer / Status Bar (Hidden on very small screens) */}
      <footer className="hidden sm:flex h-8 border-t border-slate-800 bg-slate-900/80 items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-4 text-[10px] font-medium text-slate-500 uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <Database size={12} />
            <span className="truncate max-w-[100px]">Theoretical Data</span>
          </div>
          <div className="flex items-center gap-1">
            <LayoutDashboard size={12} />
            <span>Plotly 2.32</span>
          </div>
        </div>
        <div className="text-[10px] font-mono text-slate-600">
          Interactive Lab v1.1.0
        </div>
      </footer>
    </div>
  );
};

export default App;
