import React, { useState, useCallback, useEffect } from 'react';
import { Users, Grid, RefreshCw, ListOrdered, Shuffle, Clipboard, CheckCircle2, RotateCcw } from 'lucide-react';
import { Group, AssignmentMethod } from './types';
import { generateGroups } from './utils/groupGenerator';
import InputField from './components/InputField';
import GroupCard from './components/GroupCard';

const App: React.FC = () => {
  // State for inputs
  const [studentCount, setStudentCount] = useState<number | ''>(30);
  const [groupCount, setGroupCount] = useState<number | ''>(6);

  // State for result
  const [groups, setGroups] = useState<Group[]>([]);
  const [isGenerated, setIsGenerated] = useState(false);
  const [lastMethod, setLastMethod] = useState<AssignmentMethod | null>(null);

  // UI States
  const [copied, setCopied] = useState(false);

  // Handler for group generation
  const handleGenerate = useCallback((method: AssignmentMethod) => {
    if (typeof studentCount !== 'number' || typeof groupCount !== 'number') {
      alert('학생 수와 모둠 수를 올바르게 입력해주세요.');
      return;
    }
    if (studentCount < 1 || groupCount < 1) {
      alert('최소 1명 이상의 학생과 1개 이상의 모둠이 필요합니다.');
      return;
    }
    if (groupCount > studentCount) {
      alert('모둠 수가 학생 수보다 많을 수 없습니다.');
      return;
    }

    const newGroups = generateGroups(studentCount, groupCount, method);
    setGroups(newGroups);
    setIsGenerated(true);
    setLastMethod(method);
    setCopied(false);
  }, [studentCount, groupCount]);

  const handleReset = () => {
    setIsGenerated(false);
    setGroups([]);
    setLastMethod(null);
  };

  const copyToClipboard = () => {
    if (groups.length === 0) return;

    const text = groups.map(g => `${g.name}: ${g.members.join(', ')}`).join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Initial generation for demo purposes
  useEffect(() => {
    // Optional: auto-generate on load or keep empty
    // handleGenerate(AssignmentMethod.RANDOM); 
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Users size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">모둠 편성 도우미</h1>
          </div>
          <div className="text-xs text-slate-500 font-medium hidden sm:block">
            학교 현장을 위한 간편한 도구
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full">
        
        {/* Controls Section */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <InputField
              id="studentCount"
              label="총 학생 수"
              value={studentCount}
              onChange={setStudentCount}
              placeholder="예: 30"
              min={1}
              icon={<Users size={16} className="text-slate-500" />}
            />
            <InputField
              id="groupCount"
              label="만들 모둠 수"
              value={groupCount}
              onChange={setGroupCount}
              placeholder="예: 6"
              min={1}
              icon={<Grid size={16} className="text-slate-500" />}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => handleGenerate(AssignmentMethod.RANDOM)}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-4 px-6 rounded-xl transition-colors shadow-sm text-lg"
            >
              <Shuffle size={20} />
              랜덤으로 편성하기
            </button>
            <button
              onClick={() => handleGenerate(AssignmentMethod.SEQUENTIAL)}
              className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-4 px-6 rounded-xl transition-colors border border-slate-200 text-lg"
            >
              <ListOrdered size={20} />
              번호순서대로 편성하기
            </button>
          </div>
          
          <div className="mt-4 text-center">
             <p className="text-sm text-slate-500">
               * 번호순 편성은 1,2,3번... 순서대로 모둠에 균등 배분합니다. (예: 1번→1모둠, 2번→2모둠...)
             </p>
          </div>
        </section>

        {/* Results Section */}
        {isGenerated && groups.length > 0 && (
          <section className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <span className="w-1 h-8 bg-indigo-500 rounded-full inline-block"></span>
                편성 결과
                <span className="text-sm font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-md ml-2">
                  {lastMethod === AssignmentMethod.RANDOM ? '랜덤 배정' : '번호순 배정'}
                </span>
              </h2>
              
              <div className="flex gap-2">
                 <button
                  onClick={copyToClipboard}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    copied 
                      ? 'bg-green-100 text-green-700 border border-green-200' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {copied ? <CheckCircle2 size={18} /> : <Clipboard size={18} />}
                  {copied ? '복사됨!' : '결과 복사'}
                </button>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors"
                  title="초기화"
                >
                  <RotateCcw size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {groups.map((group, index) => (
                <GroupCard key={group.id} group={group} colorIndex={index} />
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
               <h3 className="font-semibold text-indigo-900 mb-2">마음에 들지 않으신가요?</h3>
               <p className="text-indigo-700 mb-4 text-sm">다시 랜덤 버튼을 누르면 새로운 조합으로 즉시 재편성됩니다.</p>
               <button 
                 onClick={() => handleGenerate(AssignmentMethod.RANDOM)}
                 className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 hover:underline"
               >
                 <RefreshCw size={16} />
                 다시 섞기
               </button>
            </div>
          </section>
        )}
        
        {!isGenerated && (
          <div className="text-center py-20 opacity-50 select-none">
            <Grid size={64} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-400 text-lg">학생 수와 모둠 수를 입력하고 편성 버튼을 눌러주세요.</p>
          </div>
        )}
      </main>
      
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} School Tools. No AI, No Server, Just Logic.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;