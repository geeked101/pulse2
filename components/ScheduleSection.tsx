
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
              {filteredSchedule.map((entry: ScheduleEntry, index: number) => (
                <tr key={index} className="hover:bg-neutral-700/50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm sm:text-base text-gray-300">{entry.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm sm:text-base font-medium text-pulse-yellow">{entry.className}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm sm:text-base text-gray-400">{entry.instructor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-400 text-lg mt-8">No classes scheduled for {selectedDay}. Time for a rest day or personal training!</p>
      )}
      <p className="text-center mt-8 text-sm text-gray-500">Schedule subject to change. Please confirm with front desk or our app.</p>
    </SectionWrapper>
  );
};

export default ScheduleSection;
