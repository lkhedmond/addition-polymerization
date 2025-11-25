
import React from 'react';
import { LabeledPoint } from '../types';
import { 
  Shield, Flame, Droplet, Zap, Layers, ShoppingBag, Box, Anchor, 
  Eye, Sun, Minimize, Maximize, Wrench, Shirt, FlaskConical, Leaf, Circle
} from 'lucide-react';

interface ContentCardProps {
  title: string;
  content: string[] | LabeledPoint[];
  icon?: React.ReactNode;
  highlight?: boolean;
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'shield': return <Shield size={18} className="text-indigo-500" />;
    case 'flame': return <Flame size={18} className="text-orange-500" />;
    case 'droplet': return <Droplet size={18} className="text-blue-500" />;
    case 'zap': return <Zap size={18} className="text-yellow-500" />;
    case 'layers': return <Layers size={18} className="text-purple-500" />;
    case 'shopping-bag': return <ShoppingBag size={18} className="text-pink-500" />;
    case 'box': return <Box size={18} className="text-amber-700" />;
    case 'anchor': return <Anchor size={18} className="text-slate-600" />;
    case 'eye': return <Eye size={18} className="text-cyan-500" />;
    case 'sun': return <Sun size={18} className="text-yellow-600" />;
    case 'minimize': return <Minimize size={18} className="text-teal-500" />;
    case 'maximize': return <Maximize size={18} className="text-stone-600" />;
    case 'wrench': return <Wrench size={18} className="text-gray-500" />;
    case 'shirt': return <Shirt size={18} className="text-indigo-400" />;
    case 'flask': return <FlaskConical size={18} className="text-green-500" />;
    case 'leaf': return <Leaf size={18} className="text-emerald-500" />;
    default: return <Circle size={10} className="text-indigo-400 fill-current" />;
  }
};

export const ContentCard: React.FC<ContentCardProps> = ({ title, content, icon, highlight = false }) => {
  return (
    <div className={`p-6 rounded-xl border ${highlight ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-200'} shadow-sm`}>
      <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
        {icon && <span className="text-indigo-600">{icon}</span>}
        <h3 className={`text-lg font-bold ${highlight ? 'text-indigo-800' : 'text-slate-800'}`}>{title}</h3>
      </div>
      <ul className="space-y-3">
        {content.map((item, index) => {
          const isObject = typeof item === 'object';
          const text = isObject ? (item as LabeledPoint).point : (item as string);
          const iconName = isObject ? (item as LabeledPoint).icon : '';

          return (
            <li 
              key={index} 
              className="flex items-start gap-3 text-slate-700 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mt-1 shrink-0">
                {isObject ? getIcon(iconName) : <div className="mt-1.5 min-w-[6px] h-1.5 rounded-full bg-indigo-400 block" />}
              </div>
              <span className={isObject ? "font-medium" : ""}>{text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
