import React, { useState } from 'react';
import { GradeLevel } from '../types';
import { useContent } from '../context/ContentContext';
import { Plus, Trash2, Save, Edit2, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

const colors = ['emerald', 'blue', 'indigo', 'amber', 'orange', 'teal', 'rose', 'purple', 'stone', 'slate', 'red'];

export default function AdminPanel({ grade }: { grade: GradeLevel }) {
  const { contentMap, updateContent } = useContent();
  const [expandedUnit, setExpandedUnit] = useState<number | null>(null);
  
  // Local state for editing
  const [localContent, setLocalContent] = useState<any[]>(contentMap[grade] || []);

  // Sync local state when grade changes
  React.useEffect(() => {
    setLocalContent(contentMap[grade] || []);
    setExpandedUnit(null);
  }, [grade, contentMap]);

  const handleSave = () => {
    updateContent(grade, localContent);
    alert('İçerik başarıyla kaydedildi!');
  };

  const addUnit = () => {
    const newUnit = {
      title: 'Yeni Ünite',
      desc: 'Ünite açıklaması',
      iconName: 'BookOpen',
      color: 'blue',
      videoId: '',
      topics: [],
      questions: []
    };
    setLocalContent([...localContent, newUnit]);
    setExpandedUnit(localContent.length);
  };

  const updateUnit = (index: number, field: string, value: any) => {
    const updated = [...localContent];
    updated[index] = { ...updated[index], [field]: value };
    setLocalContent(updated);
  };

  const deleteUnit = (index: number) => {
    if (confirm('Bu üniteyi silmek istediğinize emin misiniz?')) {
      const updated = localContent.filter((_, i) => i !== index);
      setLocalContent(updated);
      setExpandedUnit(null);
    }
  };

  const addTopic = (unitIndex: number) => {
    const updated = [...localContent];
    updated[unitIndex].topics.push({ title: 'Yeni Konu', content: 'Konu içeriği...' });
    setLocalContent(updated);
  };

  const updateTopic = (unitIndex: number, topicIndex: number, field: string, value: string) => {
    const updated = [...localContent];
    updated[unitIndex].topics[topicIndex] = { ...updated[unitIndex].topics[topicIndex], [field]: value };
    setLocalContent(updated);
  };

  const deleteTopic = (unitIndex: number, topicIndex: number) => {
    const updated = [...localContent];
    updated[unitIndex].topics = updated[unitIndex].topics.filter((_: any, i: number) => i !== topicIndex);
    setLocalContent(updated);
  };

  const addQuestion = (unitIndex: number) => {
    const updated = [...localContent];
    if (!updated[unitIndex].questions) updated[unitIndex].questions = [];
    updated[unitIndex].questions.push({
      q: 'Yeni Soru?',
      options: ['Seçenek A', 'Seçenek B', 'Seçenek C', 'Seçenek D', 'Seçenek E'],
      answer: 0
    });
    setLocalContent(updated);
  };

  const updateQuestion = (unitIndex: number, qIndex: number, field: string, value: any) => {
    const updated = [...localContent];
    updated[unitIndex].questions[qIndex] = { ...updated[unitIndex].questions[qIndex], [field]: value };
    setLocalContent(updated);
  };

  const updateOption = (unitIndex: number, qIndex: number, optIndex: number, value: string) => {
    const updated = [...localContent];
    updated[unitIndex].questions[qIndex].options[optIndex] = value;
    setLocalContent(updated);
  };

  const deleteQuestion = (unitIndex: number, qIndex: number) => {
    const updated = [...localContent];
    updated[unitIndex].questions = updated[unitIndex].questions.filter((_: any, i: number) => i !== qIndex);
    setLocalContent(updated);
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 animate-in fade-in duration-500">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">İçerik Yönetimi</h2>
          <p className="text-slate-500 mt-2">{grade}. Sınıf içeriklerini buradan düzenleyebilirsiniz.</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm"
        >
          <Save size={20} />
          Değişiklikleri Kaydet
        </button>
      </header>

      <div className="space-y-4">
        {localContent.map((unit, uIdx) => (
          <div key={uIdx} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div 
              className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
              onClick={() => setExpandedUnit(expandedUnit === uIdx ? null : uIdx)}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg bg-${unit.color}-100 text-${unit.color}-600 flex items-center justify-center font-bold`}>
                  {uIdx + 1}
                </div>
                <h3 className="text-lg font-bold text-slate-800">{unit.title || 'İsimsiz Ünite'}</h3>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteUnit(uIdx); }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Üniteyi Sil"
                >
                  <Trash2 size={18} />
                </button>
                {expandedUnit === uIdx ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
              </div>
            </div>

            {expandedUnit === uIdx && (
              <div className="p-6 space-y-8">
                {/* Unit Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Ünite Başlığı</label>
                      <input 
                        type="text" 
                        value={unit.title} 
                        onChange={(e) => updateUnit(uIdx, 'title', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Açıklama</label>
                      <textarea 
                        value={unit.desc} 
                        onChange={(e) => updateUnit(uIdx, 'desc', e.target.value)}
                        rows={3}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Video Linki (YouTube, MP4, Vimeo vs.)</label>
                      <input 
                        type="text" 
                        value={unit.videoUrl || (unit.videoId ? `https://www.youtube.com/watch?v=${unit.videoId}` : '')} 
                        onChange={(e) => {
                          updateUnit(uIdx, 'videoUrl', e.target.value);
                          updateUnit(uIdx, 'videoId', ''); // Clear old videoId
                        }}
                        placeholder="Örn: https://youtube.com/watch?v=... veya .mp4 linki"
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">PDF Ders Notu Yükle</label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="file" 
                          accept=".pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              if (file.size > 4 * 1024 * 1024) {
                                alert("Dosya boyutu çok büyük! Tarayıcı kısıtlamaları nedeniyle lütfen 4MB'dan küçük bir PDF yükleyin.");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                updateUnit(uIdx, 'pdfUrl', reader.result as string);
                                updateUnit(uIdx, 'pdfName', file.name);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="w-full p-1.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                        {unit.pdfName && (
                          <span className="text-xs text-emerald-600 font-medium whitespace-nowrap truncate max-w-[120px]" title={unit.pdfName}>
                            Yüklendi: {unit.pdfName}
                          </span>
                        )}
                      </div>
                      {unit.pdfUrl && !unit.pdfName && unit.pdfUrl.startsWith('http') && (
                        <p className="text-xs text-slate-500 mt-1">Mevcut Link: {unit.pdfUrl}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Tema Rengi</label>
                      <select 
                        value={unit.color} 
                        onChange={(e) => updateUnit(uIdx, 'color', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      >
                        {colors.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">İkon Adı (Lucide React)</label>
                      <input 
                        type="text" 
                        value={unit.iconName || 'BookOpen'} 
                        onChange={(e) => updateUnit(uIdx, 'iconName', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Topics */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-slate-800">Konu Anlatımları</h4>
                    <button 
                      onClick={() => addTopic(uIdx)}
                      className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 transition-colors"
                    >
                      <Plus size={16} /> Konu Ekle
                    </button>
                  </div>
                  <div className="space-y-4">
                    {unit.topics.map((topic: any, tIdx: number) => (
                      <div key={tIdx} className="p-4 border border-slate-200 rounded-xl bg-slate-50 relative">
                        <button 
                          onClick={() => deleteTopic(uIdx, tIdx)}
                          className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="mb-3 pr-8">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Konu Başlığı</label>
                          <input 
                            type="text" 
                            value={topic.title} 
                            onChange={(e) => updateTopic(uIdx, tIdx, 'title', e.target.value)}
                            className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">İçerik</label>
                          <textarea 
                            value={topic.content} 
                            onChange={(e) => updateTopic(uIdx, tIdx, 'content', e.target.value)}
                            rows={4}
                            className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                      </div>
                    ))}
                    {unit.topics.length === 0 && (
                      <p className="text-sm text-slate-500 italic">Henüz konu eklenmemiş.</p>
                    )}
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Questions */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-slate-800">Ünite Testi Soruları</h4>
                    <button 
                      onClick={() => addQuestion(uIdx)}
                      className="text-sm bg-purple-50 text-purple-600 hover:bg-purple-100 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 transition-colors"
                    >
                      <Plus size={16} /> Soru Ekle
                    </button>
                  </div>
                  <div className="space-y-6">
                    {(unit.questions || []).map((q: any, qIdx: number) => (
                      <div key={qIdx} className="p-4 border border-slate-200 rounded-xl bg-white relative shadow-sm">
                        <button 
                          onClick={() => deleteQuestion(uIdx, qIdx)}
                          className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="mb-4 pr-8">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Soru {qIdx + 1}</label>
                          <textarea 
                            value={q.q} 
                            onChange={(e) => updateQuestion(uIdx, qIdx, 'q', e.target.value)}
                            rows={2}
                            className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-xs font-medium text-slate-500">Seçenekler (Doğru cevabı işaretleyin)</label>
                          {q.options.map((opt: string, oIdx: number) => (
                            <div key={oIdx} className="flex items-center gap-3">
                              <input 
                                type="radio" 
                                name={`correct-${uIdx}-${qIdx}`}
                                checked={q.answer === oIdx}
                                onChange={() => updateQuestion(uIdx, qIdx, 'answer', oIdx)}
                                className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                              />
                              <span className="text-sm font-bold text-slate-400 w-6">{String.fromCharCode(65 + oIdx)})</span>
                              <input 
                                type="text" 
                                value={opt} 
                                onChange={(e) => updateOption(uIdx, qIdx, oIdx, e.target.value)}
                                className={`flex-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-purple-500 ${q.answer === oIdx ? 'border-purple-300 bg-purple-50' : 'border-slate-300'}`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    {(!unit.questions || unit.questions.length === 0) && (
                      <p className="text-sm text-slate-500 italic">Henüz soru eklenmemiş.</p>
                    )}
                  </div>
                </div>

              </div>
            )}
          </div>
        ))}

        <button 
          onClick={addUnit}
          className="w-full py-4 border-2 border-dashed border-slate-300 rounded-2xl text-slate-500 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 hover:border-slate-400 hover:text-slate-600 transition-colors"
        >
          <Plus size={24} />
          Yeni Ünite Ekle
        </button>
      </div>
    </div>
  );
}
