import { useState } from 'react';
import { Heart, Lock, Unlock, RefreshCcw } from 'lucide-react';

export default function App() {
  const [input, setInput] = useState('');
  const [step, setStep] = useState('question'); 
  const [isCorrect, setIsCorrect] = useState(false);

  const correctAnswer = "blue";

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep('loading');
    setTimeout(() => {
      if (input.toLowerCase().trim() === correctAnswer) {
        setIsCorrect(true);
      } else {
        setIsCorrect(false);
      }
      setStep('result');
    }, 2000);
  };

  return (
    // Flex and items-center ensures it's centered on ALL screen sizes
    <div className="min-h-screen bg-rose-50 flex items-center justify-center p-4 md:p-8 font-serif">
      
      {/* Container adapts width: 100% on mobile, max-md (448px) on desktop */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 md:p-10 transition-all border border-rose-100">
        
        {/* --- QUESTION VIEW --- */}
        {step === 'question' && (
          <div className="text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-rose-100 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="text-rose-500" size={28} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">A Secret for You...</h2>
            <p className="text-gray-600 mb-8 italic text-base md:text-lg">
              "To unlock this letter, tell me: What is my favorite color?"
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your answer..."
                className="w-full px-4 py-4 border-2 border-rose-50 rounded-2xl focus:outline-none focus:border-rose-300 text-center text-lg bg-rose-50/30"
                required
              />
              <button 
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-rose-200"
              >
                Unlock Letter
              </button>
            </form>
          </div>
        )}

        {/* --- LOADING VIEW --- */}
        {step === 'loading' && (
          <div className="text-center py-12">
            <Heart className="mx-auto text-rose-500 animate-bounce" size={64} fill="currentColor" />
            <p className="mt-8 text-rose-400 font-medium animate-pulse text-lg">Thinking...</p>
          </div>
        )}

        {/* --- RESULT VIEW --- */}
        {step === 'result' && (
          <div className="animate-in slide-in-from-bottom-10 duration-1000">
            {isCorrect ? (
              <div className="text-center">
                <div className="flex justify-center mb-6"><Unlock className="text-green-500 animate-pulse" size={32} /></div>
                <h1 className="text-2xl md:text-3xl font-bold text-rose-600 mb-4 font-sans">My Dearest... ❤️</h1>
                
                {/* Scrollable letter area for mobile friendliness */}
                <div className="text-gray-700 leading-relaxed text-left space-y-4 max-h-[60vh] md:max-h-[50vh] overflow-y-auto pr-2 text-sm md:text-base scrollbar-hide">
                  <p>You got it right! I knew you'd remember the little things. It's those small moments of connection that make everything worthwhile. 🌹</p>
                  <p>I wanted to take this moment to tell you how much you mean to me. Every time we talk, the world feels a little brighter and my heart feels a little fuller. You have this incredible way of making me laugh when I'm down and keeping me grounded when things get chaotic. ✨</p>
                  <p>This Valentine's Day, I'm just grateful to have you in my corner. Whether we're sharing a quiet moment or an adventure, it's better because you're there. You are my favorite person, my best friend, and my greatest joy. 💖</p>
                  <p>Cheers to many more "blue" skies together! I hope this little surprise made your day just a fraction as bright as you make mine every single day. 🥂🥰</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="text-5xl mb-6">🧊</div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Oh... not quite.</h2>
                <p className="text-gray-500 mb-10 italic">"I thought you knew me better than that! Maybe try again? I'll give you one more shot."</p>
                <button 
                  onClick={() => setStep('question')}
                  className="flex items-center justify-center gap-2 mx-auto bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-8 py-3 rounded-2xl transition-all active:scale-95"
                >
                  <RefreshCcw size={18} /> Try again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}