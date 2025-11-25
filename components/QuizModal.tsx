import React from 'react';
import { QuizState } from '../types';
import { CheckCircle, XCircle, ChevronRight, RotateCcw, X } from 'lucide-react';

interface QuizModalProps {
  quizState: QuizState;
  setQuizState: React.Dispatch<React.SetStateAction<QuizState>>;
}

export const QuizModal: React.FC<QuizModalProps> = ({ quizState, setQuizState }) => {
  
  const handleOptionSelect = (index: number) => {
    if (quizState.isAnswerChecked) return;
    setQuizState(prev => ({ ...prev, selectedOption: index }));
  };

  const handleCheckAnswer = () => {
    if (quizState.selectedOption === null) return;
    
    const isCorrect = quizState.selectedOption === quizState.questions[quizState.currentQuestionIndex].correctAnswerIndex;
    setQuizState(prev => ({ 
        ...prev, 
        isAnswerChecked: true,
        score: isCorrect ? prev.score + 1 : prev.score
    }));
  };

  const handleNext = () => {
    if (quizState.currentQuestionIndex >= quizState.questions.length - 1) {
        setQuizState(prev => ({ ...prev, showResult: true }));
    } else {
        setQuizState(prev => ({ 
            ...prev, 
            currentQuestionIndex: prev.currentQuestionIndex + 1,
            selectedOption: null,
            isAnswerChecked: false
        }));
    }
  };

  const handleClose = () => {
    setQuizState(prev => ({ ...prev, isOpen: false }));
  };

  const handleRestart = () => {
    setQuizState(prev => ({ ...prev, isOpen: false })); // Logic in Parent would ideally re-trigger or just close
    // For simplicity, we close. The user can click start again to fetch new questions.
  };

  if (quizState.isLoading) {
      return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
              <div className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-2xl max-w-sm w-full">
                  <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-slate-600 font-medium">Generating Practice Questions...</p>
              </div>
          </div>
      );
  }

  if (quizState.showResult) {
    const percentage = Math.round((quizState.score / quizState.questions.length) * 100);
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full text-center relative">
                 <button onClick={handleClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <X size={24} />
                </button>
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                   <CheckCircle size={40} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Practice Completed!</h2>
                <p className="text-slate-600 mb-6">You scored {quizState.score} out of {quizState.questions.length} ({percentage}%)</p>
                
                <div className="flex gap-3 justify-center">
                    <button onClick={handleClose} className="px-6 py-2.5 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
  }

  const currentQ = quizState.questions[quizState.currentQuestionIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
             <div className="font-medium flex items-center gap-2">
                <span>Question {quizState.currentQuestionIndex + 1} / {quizState.questions.length}</span>
             </div>
             <button onClick={handleClose} className="text-white/80 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-6 leading-relaxed">
                {currentQ.question}
            </h3>

            <div className="space-y-3">
                {currentQ.options.map((option, idx) => {
                    let className = "w-full p-4 text-left rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ";
                    
                    if (quizState.isAnswerChecked) {
                        if (idx === currentQ.correctAnswerIndex) {
                            className += "bg-green-50 border-green-500 text-green-800";
                        } else if (idx === quizState.selectedOption) {
                            className += "bg-red-50 border-red-500 text-red-800";
                        } else {
                            className += "bg-white border-slate-200 text-slate-400 opacity-60";
                        }
                    } else {
                        if (idx === quizState.selectedOption) {
                            className += "bg-indigo-50 border-indigo-600 text-indigo-900 shadow-md";
                        } else {
                            className += "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50";
                        }
                    }

                    return (
                        <button 
                            key={idx} 
                            onClick={() => handleOptionSelect(idx)}
                            className={className}
                            disabled={quizState.isAnswerChecked}
                        >
                            <span className="font-medium">{String.fromCharCode(65 + idx)}. {option}</span>
                            {quizState.isAnswerChecked && idx === currentQ.correctAnswerIndex && (
                                <CheckCircle size={20} className="text-green-600" />
                            )}
                             {quizState.isAnswerChecked && idx === quizState.selectedOption && idx !== currentQ.correctAnswerIndex && (
                                <XCircle size={20} className="text-red-600" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Explanation */}
            {quizState.isAnswerChecked && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg animate-in slide-in-from-bottom-2 duration-300">
                    <h4 className="font-bold text-blue-900 mb-1">Explanation:</h4>
                    <p className="text-blue-800 text-sm leading-relaxed">{currentQ.explanation}</p>
                </div>
            )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
            {!quizState.isAnswerChecked ? (
                <button 
                    onClick={handleCheckAnswer}
                    disabled={quizState.selectedOption === null}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Check Answer
                </button>
            ) : (
                <button 
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    {quizState.currentQuestionIndex < quizState.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    <ChevronRight size={18} />
                </button>
            )}
        </div>
      </div>
    </div>
  );
};