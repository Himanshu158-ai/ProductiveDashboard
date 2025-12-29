import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const Motivation = () => {
    let navigate = useNavigate();

    const motivationQuotes = [
        "Keep moving forward even when progress feels slow. Consistency is quietly building your future.",
        "Discipline matters more than motivation because discipline stays when motivation disappears.",
        "Every small effort you make today is shaping a stronger and more confident version of you.",
        "Growth feels uncomfortable because you are leaving old limits behind and stepping into better.",
        "You don’t need to be perfect, you just need to show up and try again every single day.",
        "Success is built in silence when no one is watching and no one is clapping for you.",
        "Hard days are proof that you are pushing yourself beyond comfort, and that is real progress.",
        "Stop waiting for the right time. Start now and improve along the way.",
        "Your future depends more on daily habits than on big dreams or sudden motivation.",
        "It’s okay to feel tired, but don’t let tiredness turn into quitting.",
        "Focus on becoming better than yesterday, not better than someone else.",
        "Small consistent actions create results that big excuses never will.",
        "You are allowed to move slowly, but you are not allowed to stop.",
        "Every failure teaches something valuable if you choose to learn instead of quitting.",
        "Discipline is choosing what you want most over what you want right now.",
        "Confidence grows when you keep promises you make to yourself.",
        "The struggle you feel today is building strength you will need tomorrow.",
        "Work quietly, stay patient, and let your results make the noise.",
        "Don’t chase motivation, build routines that carry you forward on hard days.",
        "Success rewards those who keep going even when progress feels invisible.",
        "You become powerful the moment you stop making excuses and start taking responsibility.",
        "Progress is not always visible, but it is always happening when you stay consistent.",
        "Every step forward, no matter how small, puts distance between you and your doubts.",
        "Discipline may feel hard now, but regret feels harder later.",
        "Growth begins the moment you stop running from discomfort.",
        "You don’t need approval from others to work on becoming better.",
        "Strong habits will take you places motivation never can.",
        "Keep learning, keep building, and trust that effort always compounds.",
        "You are closer than you think, so don’t quit just because it feels hard today.",
        "Success is earned daily through effort, patience, and self-belief.",
        "Consistency turns ordinary actions into extraordinary results over time.",
        "Focus on progress, not perfection, because perfection only delays action.",
        "Every disciplined day adds confidence to your mindset.",
        "The pain of effort is temporary, but the pride of growth lasts much longer.",
        "You don’t rise to goals, you fall to the level of your daily habits.",
        "Stay committed even when the excitement fades and the work feels boring.",
        "Improvement happens when you keep going after motivation runs out.",
        "The best investment you can make is effort toward your own growth.",
        "Don’t underestimate how powerful small daily improvements can be.",
        "Your mindset today decides your position tomorrow.",
        "Working on yourself every day is the real definition of self-respect.",
        "Stay patient with results but never lazy with effort.",
        "Discipline is built when you act even without feeling inspired.",
        "The journey feels heavy because it is shaping you into someone stronger.",
        "Keep showing up, even on days when confidence feels low.",
        "Results come from repetition, not from waiting for perfect conditions.",
        "You grow faster when you stop doubting your ability to learn.",
        "Success favors those who keep moving forward despite fear.",
        "Each focused day is a brick laid toward a stronger future.",
        "Become consistent first, and success will eventually follow."
    ];

    const [Qut, setQut] = useState('');
    useEffect(() => {
        const fetchQuote = async () => {
            let rnd = Math.floor(Math.random()*51);
            setQut(motivationQuotes[rnd]);
        };

        fetchQuote();
    }, []);


    return (
  <div className="relative h-screen w-screen overflow-hidden">
    
    {/* Background Image */}
    <img
      src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/60"></div>

    {/* Back Button */}
    <button
      onClick={() => navigate(-1)}
      className="absolute top-4 left-4 sm:top-6 sm:left-6 z-30
                 px-3 py-2 sm:px-4 sm:py-2
                 bg-white/20 backdrop-blur-md
                 border border-white/30 rounded-lg
                 text-white text-sm sm:text-base font-semibold
                 hover:bg-white/30 transition"
    >
      ← Back
    </button>

    {/* Glass Card */}
    <div
      className="
        absolute top-1/2 left-1/2 z-20
        -translate-x-1/2 -translate-y-1/2

        w-[90%] sm:w-130
        min-h-65 sm:min-h-80

        bg-white/20 backdrop-blur-lg
        border border-white/30
        shadow-2xl
        rounded-2xl sm:rounded-3xl

        flex flex-col items-center justify-center
        gap-5 sm:gap-8
        px-5 sm:px-10

        text-white
      "
    >
      <h1 className="text-2xl sm:text-4xl font-bold tracking-wide underline decoration-amber-400 text-center">
        Be Motivated 🔥
      </h1>

      <p className="text-base sm:text-2xl font-medium text-center leading-relaxed">
        “{Qut}”
      </p>
    </div>
  </div>
);

}
