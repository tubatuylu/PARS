import { useState, useEffect } from 'react';
import { GradeLevel } from '../types';
import { BookOpen, Map, Globe2, Compass, Mountain, Droplets, Users, Factory, Leaf, Sun, Wind, Zap, Building2, Landmark, ShieldAlert, Recycle, ArrowLeft, Play, FileText, CheckCircle, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const themeMap: Record<string, any> = {
  emerald: { lightBg: 'bg-emerald-50', iconBg: 'bg-emerald-100', text: 'text-emerald-600', title: 'text-emerald-900', desc: 'text-emerald-700', btn: 'bg-emerald-600', btnHover: 'hover:bg-emerald-700' },
  blue: { lightBg: 'bg-blue-50', iconBg: 'bg-blue-100', text: 'text-blue-600', title: 'text-blue-900', desc: 'text-blue-700', btn: 'bg-blue-600', btnHover: 'hover:bg-blue-700' },
  indigo: { lightBg: 'bg-indigo-50', iconBg: 'bg-indigo-100', text: 'text-indigo-600', title: 'text-indigo-900', desc: 'text-indigo-700', btn: 'bg-indigo-600', btnHover: 'hover:bg-indigo-700' },
  amber: { lightBg: 'bg-amber-50', iconBg: 'bg-amber-100', text: 'text-amber-600', title: 'text-amber-900', desc: 'text-amber-700', btn: 'bg-amber-600', btnHover: 'hover:bg-amber-700' },
  orange: { lightBg: 'bg-orange-50', iconBg: 'bg-orange-100', text: 'text-orange-600', title: 'text-orange-900', desc: 'text-orange-700', btn: 'bg-orange-600', btnHover: 'hover:bg-orange-700' },
  teal: { lightBg: 'bg-teal-50', iconBg: 'bg-teal-100', text: 'text-teal-600', title: 'text-teal-900', desc: 'text-teal-700', btn: 'bg-teal-600', btnHover: 'hover:bg-teal-700' },
  rose: { lightBg: 'bg-rose-50', iconBg: 'bg-rose-100', text: 'text-rose-600', title: 'text-rose-900', desc: 'text-rose-700', btn: 'bg-rose-600', btnHover: 'hover:bg-rose-700' },
  purple: { lightBg: 'bg-purple-50', iconBg: 'bg-purple-100', text: 'text-purple-600', title: 'text-purple-900', desc: 'text-purple-700', btn: 'bg-purple-600', btnHover: 'hover:bg-purple-700' },
  stone: { lightBg: 'bg-stone-50', iconBg: 'bg-stone-100', text: 'text-stone-600', title: 'text-stone-900', desc: 'text-stone-700', btn: 'bg-stone-600', btnHover: 'hover:bg-stone-700' },
  slate: { lightBg: 'bg-slate-50', iconBg: 'bg-slate-100', text: 'text-slate-600', title: 'text-slate-900', desc: 'text-slate-700', btn: 'bg-slate-600', btnHover: 'hover:bg-slate-700' },
  red: { lightBg: 'bg-red-50', iconBg: 'bg-red-100', text: 'text-red-600', title: 'text-red-900', desc: 'text-red-700', btn: 'bg-red-600', btnHover: 'hover:bg-red-700' },
};

function getVideoInfo(url: string, fallbackId?: string) {
  const finalUrl = url || (fallbackId ? `https://www.youtube.com/watch?v=${fallbackId}` : '');
  if (!finalUrl) return null;
  
  // Check for YouTube
  const ytMatch = finalUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
  if (ytMatch) {
    return {
      type: 'youtube',
      id: ytMatch[1],
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`,
      thumb: `https://img.youtube.com/vi/${ytMatch[1]}/maxresdefault.jpg`
    };
  }
  
  // Check for direct video files
  if (finalUrl.match(/\.(mp4|webm|ogg)$/i)) {
    return { type: 'video', src: finalUrl };
  }
  
  // Fallback to generic iframe (Vimeo, etc.)
  return { type: 'iframe', src: finalUrl };
}

export default function Dashboard({ grade }: { grade: GradeLevel }) {
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const { contentMap } = useContent();
  const contents = contentMap[grade] || [];

  // Reset selection when grade changes
  useEffect(() => {
    setSelectedUnit(null);
    setIsPlaying(false);
    setShowQuiz(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [grade]);

  if (selectedUnit !== null && contents[selectedUnit]) {
    const unit = contents[selectedUnit];
    const theme = themeMap[unit.color] || themeMap.emerald;
    const IconComponent = unit.icon;

    const handleQuizSubmit = () => {
      setQuizSubmitted(true);
    };

    const score = unit.questions ? Object.keys(quizAnswers).reduce((acc, qIdx) => {
      if (quizAnswers[Number(qIdx)] === unit.questions[Number(qIdx)].answer) {
        return acc + 1;
      }
      return acc;
    }, 0) : 0;

    const videoInfo = getVideoInfo(unit.videoUrl, unit.videoId);

    return (
      <div className="max-w-4xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => {
            setSelectedUnit(null);
            setIsPlaying(false);
            setShowQuiz(false);
          }} 
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          <span>Derslere Dön</span>
        </button>

        {/* Hero Section */}
        <div className={`${theme.lightBg} p-8 sm:p-10 rounded-3xl mb-8 flex flex-col sm:flex-row items-start gap-6 border border-white/50 shadow-sm`}>
          <div className={`bg-white p-5 rounded-2xl ${theme.text} shadow-sm shrink-0`}>
            <IconComponent size={48} strokeWidth={1.5} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-sm font-bold ${theme.text} uppercase tracking-wider`}>ÜNİTE {selectedUnit + 1}</span>
              <span className="bg-white/60 px-2 py-1 rounded-md text-xs font-semibold text-slate-500">{grade}. Sınıf</span>
            </div>
            <h1 className={`text-3xl sm:text-4xl font-bold ${theme.title} mb-3 leading-tight`}>{unit.title}</h1>
            <p className={`${theme.desc} text-lg leading-relaxed`}>{unit.desc}</p>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-8">
          {/* Video Player */}
          {videoInfo ? (
            <div className="bg-slate-900 rounded-3xl aspect-video flex items-center justify-center relative overflow-hidden shadow-xl">
              {isPlaying ? (
                videoInfo.type === 'youtube' || videoInfo.type === 'iframe' ? (
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src={videoInfo.src} 
                    title="Video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                ) : (
                  <video 
                    className="absolute inset-0 w-full h-full"
                    src={videoInfo.src}
                    controls
                    autoPlay
                  />
                )
              ) : (
                <div 
                  className="absolute inset-0 w-full h-full group cursor-pointer"
                  onClick={() => setIsPlaying(true)}
                >
                  {videoInfo.type === 'youtube' && videoInfo.thumb ? (
                    <img 
                      src={videoInfo.thumb} 
                      alt="Video Thumbnail" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-50 transition-opacity"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoInfo.id}/hqdefault.jpg`;
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 w-full h-full bg-slate-800 flex items-center justify-center opacity-60 group-hover:opacity-50 transition-opacity">
                      <Play size={64} className="text-slate-600" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform border border-white/30">
                      <Play size={36} className="ml-2" fill="currentColor" />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-10">
                    <div>
                      <span className="text-white/80 text-sm font-medium mb-1 block">Ders Videosu</span>
                      <span className="text-white font-bold text-xl">{unit.title}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Topics Details */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
              <BookOpen className={theme.text} />
              Konu Anlatımı
            </h2>
            <div className="space-y-8">
              {unit.topics.map((topic: any, idx: number) => (
                <div key={idx} className="border-b border-slate-100 pb-8 last:border-0 last:pb-0">
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${theme.iconBg} ${theme.text} flex items-center justify-center text-sm`}>
                      {idx + 1}
                    </div>
                    {topic.title}
                  </h3>
                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                    <p>{topic.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {unit.pdfUrl ? (
              <a 
                href={unit.pdfUrl}
                download={unit.pdfName || "ders_notu.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-slate-200 p-5 rounded-2xl flex items-center justify-center gap-3 text-slate-700 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all group"
              >
                <FileText size={24} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
                Ders Notunu İndir (PDF)
              </a>
            ) : (
              <button disabled className="bg-slate-50 border-2 border-slate-200 p-5 rounded-2xl flex items-center justify-center gap-3 text-slate-400 font-bold cursor-not-allowed">
                <FileText size={24} className="text-slate-300" />
                PDF Bulunmuyor
              </button>
            )}
            <button 
              onClick={() => {
                setShowQuiz(!showQuiz);
                if (!showQuiz) {
                  setTimeout(() => {
                    document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className={`${theme.btn} text-white p-5 rounded-2xl flex items-center justify-center gap-3 font-bold ${theme.btnHover} transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5`}
            >
              <CheckCircle size={24} />
              {showQuiz ? 'Testi Gizle' : 'Ünite Testini Çöz'}
            </button>
          </div>

          {/* Quiz Section */}
          {showQuiz && unit.questions && (
            <div id="quiz-section" className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  <CheckCircle className={theme.text} />
                  Ünite Testi
                </h2>
                {quizSubmitted && (
                  <div className={`px-4 py-2 rounded-xl font-bold ${score === unit.questions.length ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    Sonuç: {score} / {unit.questions.length}
                  </div>
                )}
              </div>

              <div className="space-y-8">
                {unit.questions.map((q: any, qIdx: number) => (
                  <div key={qIdx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">
                      <span className="text-slate-400 mr-2">{qIdx + 1}.</span>
                      {q.q}
                    </h3>
                    <div className="space-y-3">
                      {q.options.map((opt: string, oIdx: number) => {
                        const isSelected = quizAnswers[qIdx] === oIdx;
                        const isCorrect = q.answer === oIdx;
                        const showCorrect = quizSubmitted && isCorrect;
                        const showWrong = quizSubmitted && isSelected && !isCorrect;

                        let btnClass = "w-full text-left p-4 rounded-xl border transition-all ";
                        
                        if (showCorrect) {
                          btnClass += "bg-emerald-50 border-emerald-500 text-emerald-800 font-medium";
                        } else if (showWrong) {
                          btnClass += "bg-red-50 border-red-500 text-red-800 font-medium";
                        } else if (isSelected) {
                          btnClass += `${theme.lightBg} border-${theme.color}-500 ${theme.text} font-medium`;
                        } else {
                          btnClass += "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50";
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                            disabled={quizSubmitted}
                            className={btnClass}
                          >
                            <div className="flex items-center justify-between">
                              <span><span className="font-bold mr-2 opacity-60">{String.fromCharCode(65 + oIdx)})</span> {opt}</span>
                              {showCorrect && <CheckCircle size={20} className="text-emerald-500" />}
                              {showWrong && <X size={20} className="text-red-500" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {!quizSubmitted && (
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(quizAnswers).length !== unit.questions.length}
                    className={`px-8 py-3 rounded-xl font-bold text-white transition-all ${Object.keys(quizAnswers).length === unit.questions.length ? theme.btn + ' ' + theme.btnHover : 'bg-slate-300 cursor-not-allowed'}`}
                  >
                    Testi Bitir
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Ders İçerikleri</h2>
          <p className="text-slate-500 mt-2">{grade}. Sınıf MEB (OGM Materyal) müfredatına uygun coğrafya konuları.</p>
        </div>
        <a 
          href={`https://ogmmateryal.eba.gov.tr/`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-medium transition-colors"
        >
          <BookOpen size={18} />
          OGM Materyal'de Aç
        </a>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {contents.map((item, idx) => {
          const IconComponent = item.icon;
          const theme = themeMap[item.color] || themeMap.emerald;
          
          return (
            <div 
              key={idx} 
              onClick={() => setSelectedUnit(idx)}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer group flex flex-col h-full"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${theme.iconBg} ${theme.text}`}>
                  <IconComponent size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1 leading-tight group-hover:text-slate-900 transition-colors">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Alt Başlıklar</h4>
                <div className="flex flex-wrap gap-2">
                  {item.topics.map((topic: any, tIdx: number) => (
                    <span key={tIdx} className="bg-slate-50 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-100">
                      {topic.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300">ÜNİTE {idx + 1}</span>
                <button className={`font-bold flex items-center gap-1 transition-colors ${theme.text}`}>
                  Çalışmaya Başla &rarr;
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
