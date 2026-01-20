
import React from 'react';
import { InteractionState } from '../types';
import { MousePointer2, Target, Zap } from 'lucide-react';

interface InfoPanelProps {
  state: InteractionState;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ state }) => {
  const DataRow: React.FC<{ label: string; value: string | number; color?: string }> = ({ label, value, color }) => (
    <div className="flex justify-between items-center py-2 border-b border-slate-700/50 gap-4">
      <span className="text-slate-400 text-xs md:text-sm font-medium whitespace-nowrap">{label}</span>
      <span className={`text-xs md:text-sm font-mono truncate ${color || 'text-slate-200'}`}>{value}</span>
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Live Hover Info */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 shadow-lg backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-3 text-sky-400">
          <MousePointer2 size={16} />
          <h3 className="font-bold uppercase tracking-wider text-[10px] md:text-xs">Live Inspection</h3>
        </div>
        {state.hovered ? (
          <div className="space-y-1">
            <DataRow label="Material" value={state.hovered.material} />
            <DataRow 
              label="Carrier" 
              value={state.hovered.carrier} 
              color={state.hovered.carrier === 'Electron' ? 'text-blue-400' : 'text-amber-400'} 
            />
            <DataRow label="Doping" value={`${state.hovered.n.toExponential(2)}`} />
            <DataRow label="Mobility" value={`${state.hovered.mobility.toFixed(1)}`} color="text-emerald-400" />
            <DataRow 
              label="Product (N·μ)" 
              value={(state.hovered.n * state.hovered.mobility).toExponential(2)} 
              color="text-sky-400"
            />
          </div>
        ) : (
          <p className="text-slate-500 text-xs italic">Hover curves to inspect</p>
        )}
      </div>

      {/* Selected Point Info */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 shadow-lg backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-3 text-rose-400">
          <Target size={16} />
          <h3 className="font-bold uppercase tracking-wider text-[10px] md:text-xs">Selection Marker</h3>
        </div>
        {state.selected ? (
          <div className="space-y-1">
            <DataRow label="Material" value={state.selected.material} />
            <DataRow label="Carrier" value={state.selected.carrier} />
            <DataRow label="Doping" value={`${state.selected.n.toExponential(2)}`} />
            <DataRow label="Mobility" value={`${state.selected.mobility.toFixed(1)}`} color="text-emerald-400" />
            <DataRow 
              label="Product (N·μ)" 
              value={(state.selected.n * state.selected.mobility).toExponential(2)} 
              color="text-sky-400"
            />
          </div>
        ) : (
          <p className="text-slate-500 text-xs italic">Click data to pin</p>
        )}
      </div>

      {/* Physics Context */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 shadow-lg">
        <h3 className="text-slate-300 font-bold mb-3 flex items-center gap-2 text-xs md:text-sm">
           <Zap size={14} className="text-yellow-400" /> Physics Note
        </h3>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          At high doping levels, ionized impurity scattering dominates, causing the noticeable drop in mobility seen on the right side of the plot.
        </p>
      </div>
    </div>
  );
};

export default InfoPanel;
