
import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { SCHEDULE_DATA } from '../constants';
import { ScheduleEntry } from '../types';

const ScheduleSection: React.FC = () => {
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [selectedDay, setSelectedDay] = useState<string>(daysOfWeek[0]);

  const filteredSchedule = SCHEDULE_DATA.filter(entry => entry.day === selectedDay);

  return (
    <SectionWrapper id="schedule" title="Class Schedule" subtitle="Find Your Rhythm, Pick Your Class" bgClassName="bg-pulse-dark">
      <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
        {daysOfWeek.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 sm:px-6 sm:py-3 rounded-md font-medium text-sm sm:text-base transition-all duration-200
              ${selectedDay === day 
                ? 'bg-pulse-red text-white shadow-lg scale-105' 
                : 'bg-neutral-700 text-gray-300 hover:bg-pulse-yellow hover:text-pulse-dark'
              }`}
          >
            {day}
          </button>
        ))}
      </div>

      {filteredSchedule.length > 0 ? (
        <div className="overflow-x-auto bg-neutral-800 rounded-lg shadow-xl">
          <table className="min-w-full divide-y divide-neutral-700">
            <thead className="bg-neutral-900">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs sm:text-sm font-semibold text-pulse-yellow uppercase tracking-wider">
                  Time
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs sm:text-sm font-semibold text-pulse-yellow uppercase tracking-wider">
                  Class Name
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs sm:text-sm font-semibold text-pulse-yellow uppercase tracking-wider">
                  Instructor
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {filteredSchedule.map((entry: ScheduleEntry, index: number) => {
                const isWOD = entry.time === 'WOD';
                return (
                  <tr key={index} className={`${isWOD ? 'bg-pulse-red/10 animate-pulse-subtle' : 'hover:bg-neutral-700/50'} transition-colors duration-150`}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm sm:text-base">
                      {isWOD ? (
                        <span className="bg-pulse-red text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-lg">Workout of Day</span>
                      ) : (
                        <span className="text-gray-300">{entry.time}</span>
                      )}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm sm:text-base font-black tracking-tight ${isWOD ? 'text-white' : 'text-pulse-yellow'}`}>
                      {entry.className}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm sm:text-base text-gray-400 italic font-medium">
                      {isWOD ? 'All Day Rotation' : entry.instructor}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-neutral-800/50 rounded-lg border border-white/5">
          <svg className="mx-auto h-12 w-12 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <p className="text-gray-400 text-lg font-medium italic">Recovery & Rest Day. Reclaim your energy!</p>
        </div>
      )}
      <p className="text-center mt-8 text-sm text-gray-500">Schedule subject to change. Please confirm with front desk or our app.</p>
    </SectionWrapper>
  );
};

export default ScheduleSection;
