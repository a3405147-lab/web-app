import React from 'react';
import { Group } from '../types';

interface GroupCardProps {
  group: Group;
  colorIndex: number;
}

// A palette of nice background colors for the headers
const HEADER_COLORS = [
  'bg-indigo-500',
  'bg-rose-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-sky-500',
  'bg-violet-500',
  'bg-orange-500',
  'bg-teal-500',
];

const GroupCard: React.FC<GroupCardProps> = ({ group, colorIndex }) => {
  const headerColor = HEADER_COLORS[colorIndex % HEADER_COLORS.length];

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className={`${headerColor} px-4 py-3 flex justify-between items-center`}>
        <h3 className="text-white font-bold text-lg">{group.name}</h3>
        <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          {group.members.length}명
        </span>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-2">
          {group.members.length > 0 ? (
            group.members.map((studentId) => (
              <span
                key={studentId}
                className="inline-flex justify-center items-center w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200 shadow-sm"
              >
                {studentId}
              </span>
            ))
          ) : (
            <span className="text-slate-400 text-sm italic w-full text-center py-2">
              배정된 학생이 없습니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupCard;