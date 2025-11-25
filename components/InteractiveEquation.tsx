import React, { useState } from 'react';
import { FlaskConical, ArrowRight, Info } from 'lucide-react';
import { EquationComponents, PolymerType } from '../types';

interface InteractiveEquationProps {
  components: EquationComponents;
  polymerType: PolymerType;
}

const MonomerStructureSVG: React.FC<{ type: PolymerType }> = ({ type }) => {
  const isStyrene = type === PolymerType.STYRENE;
  
  // Define groups based on polymer type
  // Standard Ethene: All H
  let groups = { tl: 'H', bl: 'H', tr: 'H', br: 'H' };
  
  switch(type) {
      case PolymerType.PROPENE:
          groups = { tl: 'H', bl: 'H', tr: 'CH₃', br: 'H' };
          break;
      case PolymerType.CHLOROETHENE:
          groups = { tl: 'H', bl: 'H', tr: 'Cl', br: 'H' };
          break;
      case PolymerType.STYRENE:
          groups = { tl: 'H', bl: 'H', tr: '', br: 'H' }; // tr handled by hexagon drawing
          break;
      case PolymerType.PMMA:
          groups = { tl: 'H', bl: 'H', tr: 'CH₃', br: 'COOCH₃' };
          break;
      default:
          groups = { tl: 'H', bl: 'H', tr: 'H', br: 'H' };
  }

  return (
    <div className="w-full max-w-[320px] mx-auto bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
      <svg viewBox="0 0 300 180" className="w-full h-auto overflow-visible">
          {/* Main C=C Double Bond */}
          {/* Double lines */}
          <line x1="120" y1="90" x2="180" y2="90" stroke="#334155" strokeWidth="4" />
          <line x1="120" y1="110" x2="180" y2="110" stroke="#334155" strokeWidth="4" />
          
          {/* Carbon Atoms */}
          <circle cx="120" cy="100" r="16" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <text x="120" y="106" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1e293b" fontFamily="monospace">C</text>
          
          <circle cx="180" cy="100" r="16" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <text x="180" y="106" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1e293b" fontFamily="monospace">C</text>

          {/* Bonds to groups */}
          {/* Left Top */}
          <line x1="108" y1="90" x2="80" y2="60" stroke="#334155" strokeWidth="2" />
          {/* Left Bottom */}
          <line x1="108" y1="110" x2="80" y2="140" stroke="#334155" strokeWidth="2" />
          {/* Right Top */}
          <line x1="192" y1="90" x2="220" y2="60" stroke="#334155" strokeWidth="2" />
          {/* Right Bottom */}
          <line x1="192" y1="110" x2="220" y2="140" stroke="#334155" strokeWidth="2" />

          {/* Labels */}
          {/* Left Top Group */}
          <text x="75" y="55" textAnchor="end" fontSize="20" fontWeight="medium" fill="#0f172a">{groups.tl}</text>
          {/* Left Bottom Group */}
          <text x="75" y="155" textAnchor="end" fontSize="20" fontWeight="medium" fill="#0f172a">{groups.bl}</text>
          
          {/* Right Top Group */}
          {isStyrene ? (
             <g transform="translate(225, 35)">
                {/* Benzene Ring Schematic */}
                <path d="M0,15 L10,0 L26,0 L36,15 L26,30 L10,30 Z" fill="none" stroke="#334155" strokeWidth="2" />
                <circle cx="18" cy="15" r="8" fill="none" stroke="#334155" strokeWidth="1" />
             </g>
          ) : (
             <text x="225" y="55" textAnchor="start" fontSize="20" fontWeight="medium" fill="#0f172a">{groups.tr}</text>
          )}

          {/* Right Bottom Group */}
          <text x="225" y="155" textAnchor="start" fontSize="20" fontWeight="medium" fill="#0f172a">{groups.br}</text>
      </svg>
      <div className="text-center mt-2 text-xs text-slate-400 font-medium tracking-widest uppercase">Structural Formula</div>
    </div>
  );
};

export const InteractiveEquation: React.FC<InteractiveEquationProps> = ({ components, polymerType }) => {
  const [selectedPart, setSelectedPart] = useState<'monomer' | 'condition' | 'polymer' | null>(null);

  const getHighlightClass = (part: 'monomer' | 'condition' | 'polymer') => {
    if (selectedPart === part) {
      return "ring-4 ring-indigo-300 bg-indigo-50 border-indigo-500 scale-105";
    }
    return "hover:bg-slate-50 border-slate-200 hover:border-indigo-300";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-50 to-white p-4 border-b border-indigo-100 flex items-center gap-2">
        <FlaskConical className="text-indigo-600" size={20} />
        <h3 className="font-bold text-slate-800">Interactive Equation (互動反應式)</h3>
        <span className="text-xs text-indigo-400 font-medium ml-auto px-2 py-1 bg-white rounded-full border border-indigo-100">Click components below</span>
      </div>

      <div className="p-6">
        {/* Interactive Diagram Area */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 select-none">
          
          {/* Monomer Button */}
          <button 
            onClick={() => setSelectedPart('monomer')}
            className={`group relative p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 min-w-[140px] ${getHighlightClass('monomer')}`}
          >
            <span className="text-3xl font-serif text-slate-400 italic font-bold absolute -left-4 top-1/2 -translate-y-1/2">n</span>
            <div className="font-mono font-bold text-lg text-slate-800 bg-slate-100 px-3 py-1 rounded">
              {components.monomerStructure}
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Monomer (單體)</span>
            {selectedPart === 'monomer' && <div className="absolute -bottom-2 w-2 h-2 bg-indigo-500 rotate-45"></div>}
          </button>

          {/* Arrow / Condition Button */}
          <button 
            onClick={() => setSelectedPart('condition')}
            className={`group relative px-6 py-2 rounded-lg transition-all duration-300 flex flex-col items-center ${selectedPart === 'condition' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-indigo-500'}`}
          >
            <span className="text-xs font-semibold mb-1">{components.conditionDetails}</span>
            <ArrowRight size={32} strokeWidth={3} />
            <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Polymerization</span>
          </button>

          {/* Polymer Button */}
          <button 
            onClick={() => setSelectedPart('polymer')}
            className={`group relative p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 min-w-[140px] ${getHighlightClass('polymer')}`}
          >
             <div className="flex items-center">
                <span className="text-3xl text-slate-400 font-light">-</span>
                <span className="text-4xl text-slate-600 font-light">[</span>
                <div className="font-mono font-bold text-lg text-indigo-900 bg-indigo-50 px-3 py-1 rounded mx-1">
                  {components.polymerStructure.replace(/-\[|\]n|n/g, '').replace(/-/g, '—')}
                </div>
                <span className="text-4xl text-slate-600 font-light">]</span>
                <span className="text-xl font-serif text-slate-500 italic font-bold translate-y-2">n</span>
             </div>
             <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Polymer (聚合物)</span>
             {selectedPart === 'polymer' && <div className="absolute -bottom-2 w-2 h-2 bg-indigo-500 rotate-45"></div>}
          </button>

        </div>

        {/* Info Panel */}
        <div className={`rounded-xl p-5 border transition-all duration-500 ${selectedPart ? 'bg-indigo-50 border-indigo-200 opacity-100 translate-y-0' : 'bg-slate-50 border-slate-100 opacity-80 translate-y-2'}`}>
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-full ${selectedPart ? 'bg-indigo-200 text-indigo-700' : 'bg-slate-200 text-slate-500'}`}>
              <Info size={24} />
            </div>
            <div className="flex-1 w-full">
              <h4 className="font-bold text-lg text-slate-800 mb-2">
                {selectedPart === 'monomer' && components.monomerName}
                {selectedPart === 'condition' && "Reaction Conditions (反應條件)"}
                {selectedPart === 'polymer' && components.polymerName}
                {!selectedPart && "Select a component"}
              </h4>
              
              <div className="text-slate-600 leading-relaxed w-full">
                {selectedPart === 'monomer' && (
                    <div className="space-y-4">
                         <MonomerStructureSVG type={polymerType} />
                         <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                             <h5 className="text-xs font-bold text-indigo-800 uppercase mb-1">Description</h5>
                             <p className="text-sm">{components.monomerDescription}</p>
                         </div>
                    </div>
                )}
                
                {selectedPart === 'condition' && (
                    <p>加成聚合作用通常需要高壓、高溫及催化劑協助進行。反應中，單體的碳-碳雙鍵斷裂，形成新的單鍵連接成長鏈。</p>
                )}

                {selectedPart === 'polymer' && (
                    <div className="space-y-3">
                        <div className="p-4 bg-white border border-indigo-100 rounded-lg inline-block shadow-sm">
                            <div className="font-mono text-2xl font-bold text-indigo-900 tracking-wide">
                                {components.polymerStructure}
                            </div>
                            <div className="text-xs text-indigo-400 mt-1 font-medium uppercase tracking-wider">Repeating Unit Structure</div>
                         </div>
                         <p>{components.polymerDescription}</p>
                    </div>
                )}

                {!selectedPart && <p>Click on the Monomer, Arrow, or Polymer above to see detailed chemical structures and explanations.</p>}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
