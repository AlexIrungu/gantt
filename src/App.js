import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronRight } from 'lucide-react';

const GanttChart = () => {
  const [expandedPhases, setExpandedPhases] = useState({
    'PROJECT PERIOD': true,
    'INSTALLATION': true
  });

  const tasks = [
    { id: 1, name: 'Project Kick-Off Meeting', start: '2025-08-13', end: '2025-08-13', phase: 'PROJECT PERIOD', color: 'bg-purple-500' },
    { id: 2, name: 'Design', start: '2025-08-14', end: '2025-08-21', phase: 'Design', color: 'bg-blue-500' },
    { id: 3, name: 'Preliminary Design Review (PDR)', start: '2025-08-14', end: '2025-08-21', phase: 'Design', color: 'bg-blue-400' },
    { id: 4, name: 'Procuring of Imported Materials', start: '2025-09-01', end: '2025-09-10', phase: 'Procurement', color: 'bg-yellow-500' },
    { id: 5, name: 'Procuring of Local Material', start: '2025-09-25', end: '2025-09-30', phase: 'Procurement', color: 'bg-yellow-400' },
    { id: 6, name: 'Site Review', start: '2025-10-06', end: '2025-10-21', phase: 'Reviews', color: 'bg-orange-500' },
    { id: 7, name: 'Critical Design Review (CDR)', start: '2025-10-27', end: '2025-11-05', phase: 'Reviews', color: 'bg-orange-400' },
    { id: 8, name: 'Preparation for FAT', start: '2025-11-10', end: '2025-11-21', phase: 'Testing', color: 'bg-green-500' },
    { id: 9, name: 'FAT Training', start: '2025-11-22', end: '2025-11-28', phase: 'Testing', color: 'bg-green-400' },
    { id: 10, name: 'Meeting at KPLC', start: '2025-12-16', end: '2025-12-16', phase: 'PROJECT PERIOD', color: 'bg-purple-400' },
    { id: 11, name: 'Delivery of Local Materials to Site', start: '2025-12-18', end: '2025-12-18', phase: 'PROJECT PERIOD', color: 'bg-purple-300' },
    { id: 12, name: 'Cabling and Masonry Work', start: '2026-01-06', end: '2026-01-23', phase: 'Pre-Installation', color: 'bg-indigo-500' },
    { id: 13, name: 'Installation of CCTV and Access Control', start: '2026-01-27', end: '2026-02-13', phase: 'INSTALLATION', color: 'bg-red-500' },
    { id: 14, name: 'Configuration and Testing', start: '2026-02-17', end: '2026-03-06', phase: 'INSTALLATION', color: 'bg-red-400' },
    { id: 15, name: 'Commissioning', start: '2026-03-13', end: '2026-04-06', phase: 'INSTALLATION', color: 'bg-red-300' }
  ];

  const months = [
    { name: 'Aug', year: '2025', days: 31, startDay: 13 },
    { name: 'Sep', year: '2025', days: 30, startDay: 1 },
    { name: 'Oct', year: '2025', days: 31, startDay: 1 },
    { name: 'Nov', year: '2025', days: 30, startDay: 1 },
    { name: 'Dec', year: '2025', days: 31, startDay: 1 },
    { name: 'Jan', year: '2026', days: 31, startDay: 1 },
    { name: 'Feb', year: '2026', days: 28, startDay: 1 },
    { name: 'Mar', year: '2026', days: 31, startDay: 1 },
    { name: 'Apr', year: '2026', days: 30, startDay: 1 }
  ];

  const projectStart = new Date('2025-08-13');
  const projectEnd = new Date('2026-04-06');
  const totalDays = Math.ceil((projectEnd - projectStart) / (1000 * 60 * 60 * 24));

  const getTaskPosition = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const startOffset = Math.ceil((startDate - projectStart) / (1000 * 60 * 60 * 24));
    const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      left: `${(startOffset / totalDays) * 100}%`,
      width: `${(duration / totalDays) * 100}%`
    };
  };

  const phases = [...new Set(tasks.map(t => t.phase))];

  const togglePhase = (phase) => {
    setExpandedPhases(prev => ({
      ...prev,
      [phase]: !prev[phase]
    }));
  };

  const today = new Date();
  const todayOffset = Math.ceil((today - projectStart) / (1000 * 60 * 60 * 24));
  const todayPosition = `${(todayOffset / totalDays) * 100}%`;

  return (
    <div className="w-full h-screen bg-gray-50 p-6 overflow-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <Calendar className="text-blue-600" />
              Project Work Schedule
            </h1>
            <p className="text-gray-600 mt-1">KP1/9A.2/0T/043/SS/24-25 - CCTV & Access Control Installation</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Duration</div>
            <div className="text-xl font-semibold text-gray-800">Aug 2025 - Apr 2026</div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Task List */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-gray-100 p-3 font-semibold text-gray-700 rounded-t">
              Activities
            </div>
            <div className="border border-gray-200 rounded-b">
              {phases.map((phase, idx) => (
                <div key={idx}>
                  <div 
                    className="flex items-center gap-2 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer hover:bg-gray-100"
                    onClick={() => togglePhase(phase)}
                  >
                    {expandedPhases[phase] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <span className="font-semibold text-sm text-gray-700">{phase}</span>
                  </div>
                  {expandedPhases[phase] && tasks.filter(t => t.phase === phase).map(task => (
                    <div key={task.id} className="p-3 border-b border-gray-100 text-sm text-gray-600 pl-8 hover:bg-blue-50">
                      {task.name}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Gantt Chart */}
          <div className="flex-1 overflow-x-auto">
            <div className="min-w-max">
              {/* Timeline Header */}
              <div className="flex bg-gray-100 border border-gray-200 rounded-t">
                {months.map((month, idx) => (
                  <div key={idx} className="flex-1 p-2 text-center border-r border-gray-300 last:border-r-0">
                    <div className="font-semibold text-sm text-gray-700">{month.name} {month.year}</div>
                  </div>
                ))}
              </div>

              {/* Chart Area */}
              <div className="border border-gray-200 border-t-0 rounded-b relative bg-white" style={{ minHeight: '600px' }}>
                {/* Grid Lines */}
                <div className="absolute inset-0 flex">
                  {months.map((month, idx) => (
                    <div key={idx} className="flex-1 border-r border-gray-200 last:border-r-0"></div>
                  ))}
                </div>

                {/* Today Line */}
                {todayOffset >= 0 && todayOffset <= totalDays && (
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20"
                    style={{ left: todayPosition }}
                  >
                    <div className="absolute -top-6 left-0 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      Today
                    </div>
                  </div>
                )}

                {/* Tasks */}
                <div className="relative">
                  {phases.map((phase, phaseIdx) => (
                    <div key={phaseIdx}>
                      <div className="h-10 border-b border-gray-100 bg-gray-50"></div>
                      {expandedPhases[phase] && tasks.filter(t => t.phase === phase).map(task => {
                        const pos = getTaskPosition(task.start, task.end);
                        return (
                          <div key={task.id} className="h-12 border-b border-gray-100 relative">
                            <div 
                              className={`absolute ${task.color} text-white text-xs px-3 py-2 rounded shadow-md top-1/2 transform -translate-y-1/2 hover:shadow-lg transition-shadow cursor-pointer`}
                              style={{ left: pos.left, width: pos.width }}
                              title={`${task.name}\n${task.start} to ${task.end}`}
                            >
                              <div className="truncate font-medium">{task.name}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span>Project Milestones</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Design</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Procurement</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Testing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-indigo-500 rounded"></div>
            <span>Pre-Installation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Installation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;