import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ContentCard } from './components/ContentCard';
import { QuizModal } from './components/QuizModal';
import { InteractiveEquation } from './components/InteractiveEquation';
import { ChatBot } from './components/ChatBot';
import { generateLessonContent, generateQuiz } from './services/geminiService';
import { GenerationState, PolymerType, QuizState } from './types';
import { 
  Atom, 
  FlaskConical, 
  ScrollText, 
  AlertTriangle, 
  Settings2, 
  RefreshCw, 
  Download,
  BrainCircuit
} from 'lucide-react';

const App: React.FC = () => {
  const [selectedPolymer, setSelectedPolymer] = useState<PolymerType>(PolymerType.ETHENE);
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    content: null,
  });

  const [quizState, setQuizState] = useState<QuizState>({
    isOpen: false,
    isLoading: false,
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    showResult: false,
    selectedOption: null,
    isAnswerChecked: false
  });

  const fetchData = useCallback(async (polymer: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const contentData = await generateLessonContent(polymer);
      
      setState({
        isLoading: false,
        error: null,
        content: contentData,
      });
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: err.message || "Failed to generate content. Please check API Key." 
      }));
    }
  }, []);

  useEffect(() => {
    fetchData(PolymerType.ETHENE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePolymerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newVal = e.target.value as PolymerType;
    setSelectedPolymer(newVal);
    fetchData(newVal);
  };

  const handlePrint = () => {
    window.print();
  };

  const startQuiz = async () => {
    setQuizState(prev => ({ ...prev, isOpen: true, isLoading: true, showResult: false, score: 0, currentQuestionIndex: 0 }));
    try {
        const questions = await generateQuiz(selectedPolymer);
        setQuizState(prev => ({
            ...prev,
            isLoading: false,
            questions: questions,
            currentQuestionIndex: 0,
            score: 0,
            selectedOption: null,
            isAnswerChecked: false
        }));
    } catch (error) {
        console.error("Quiz generation failed", error);
        setQuizState(prev => ({ ...prev, isLoading: false, isOpen: false }));
        alert("Failed to load practice questions. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 print:bg-white relative">
      <div className="print:hidden">
        <Header />
      </div>

      <main className="flex-grow max-w-7xl mx-auto w-full p-4 md:p-8 pb-24">
        
        {/* Controls Section */}
        <section className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between print:hidden sticky top-4 z-10">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 text-slate-600">
              <Settings2 size={20} />
              <span className="font-medium">Select Monomer:</span>
            </div>
            <select 
              value={selectedPolymer}
              onChange={handlePolymerChange}
              className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full md:w-64 p-2.5"
              disabled={state.isLoading}
            >
              {Object.values(PolymerType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
             <button 
              onClick={() => fetchData(selectedPolymer)}
              disabled={state.isLoading}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw size={18} className={state.isLoading ? "animate-spin" : ""} />
              {state.isLoading ? "Generating..." : "Regenerate"}
            </button>
            <button 
              onClick={handlePrint}
              disabled={state.isLoading || !state.content}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors"
            >
              <Download size={18} />
              PDF / Print
            </button>
          </div>
        </section>

        {/* Error State */}
        {state.error && (
          <div className="mb-8 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertTriangle size={24} />
            <p>{state.error}</p>
          </div>
        )}

        {/* Loading State Skeleton */}
        {state.isLoading && !state.content && (
          <div className="animate-pulse space-y-6">
            <div className="h-64 bg-slate-300 rounded-xl w-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-40 bg-slate-200 rounded-xl"></div>
              <div className="h-40 bg-slate-200 rounded-xl"></div>
            </div>
            <div className="h-96 bg-slate-200 rounded-xl"></div>
          </div>
        )}

        {/* Content Display */}
        {state.content && (
          <div className="space-y-6 print:space-y-4">
            
            {/* Title & Header for Print */}
            <div className="hidden print:block mb-6 border-b-2 border-slate-800 pb-4">
               <h1 className="text-3xl font-bold text-slate-900">{state.content.title}</h1>
               <p className="text-slate-600 mt-2">HKDSE Chemistry - Polymer Chemistry Module</p>
            </div>

            {/* Interactive Equation Section */}
            <div className="mb-6">
                 <InteractiveEquation 
                   components={state.content.equationComponents} 
                   polymerType={selectedPolymer}
                 />
            </div>

            {/* Core Concepts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <ContentCard 
                    title="Definition (定義)" 
                    content={state.content.definition}
                    icon={<Atom size={20} />}
                  />
                 <ContentCard 
                    title="Reaction Conditions (反應條件)" 
                    content={state.content.conditions}
                    icon={<Settings2 size={20} />}
                  />
            </div>
            
            {/* Properties & Uses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <ContentCard 
                title="Properties (性質)" 
                content={state.content.properties}
                icon={<ScrollText size={20} />}
              />
               <ContentCard 
                title="Daily Uses (日常應用)" 
                content={state.content.uses}
                icon={<FlaskConical size={20} />}
              />
            </div>

            {/* Exam Tips */}
            <div className="mt-8 border-t-4 border-yellow-400 pt-6">
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-yellow-100 p-2 rounded-full text-yellow-700">
                    <AlertTriangle size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-yellow-800">HKDSE Exam Tips (考試錦囊)</h3>
                </div>
                <div className="space-y-2">
                   {state.content.examTips.map((tip, idx) => (
                      <div key={idx} className="flex gap-2 text-slate-800 leading-relaxed">
                          <span className="text-yellow-600 font-bold">•</span>
                          <span>{tip}</span>
                      </div>
                   ))}
                </div>
              </div>
            </div>

            {/* Practice Button Section */}
            <div className="mt-12 mb-8 flex flex-col items-center justify-center p-8 bg-indigo-900 rounded-2xl shadow-xl text-white print:hidden">
               <h2 className="text-2xl font-bold mb-3">Ready to test your knowledge?</h2>
               <p className="text-indigo-200 mb-6 text-center max-w-lg">
                 Practice with HKDSE-style Multiple Choice questions based on the content above.
               </p>
               <button 
                 onClick={startQuiz}
                 className="flex items-center gap-3 px-8 py-4 bg-white text-indigo-900 rounded-full font-bold text-lg hover:bg-indigo-50 hover:scale-105 transition-all shadow-lg"
               >
                 <BrainCircuit size={24} />
                 Start Practice (做練習)
               </button>
            </div>

            <div className="text-center text-slate-400 text-sm py-8 print:hidden">
              Generated by Gemini AI • HKDSE Study Companion
            </div>
          </div>
        )}
      </main>

      <ChatBot />

      {/* Quiz Modal */}
      {quizState.isOpen && (
        <QuizModal 
          quizState={quizState} 
          setQuizState={setQuizState} 
        />
      )}
    </div>
  );
};

export default App;