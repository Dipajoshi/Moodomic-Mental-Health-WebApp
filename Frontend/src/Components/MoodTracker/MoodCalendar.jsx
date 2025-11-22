import React, { useEffect, useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth, 
  isSameDay,
} from 'date-fns';

const moodToEmoji = {
  Joy: '😊',
  Sadness: '😢',
  Anger: '😠',
  Fear: '😨',
  Disgust: '🤢',
  Trust: '🤝',
  Surprise: '😲',
  Anticipation: '🤔',
};

const MoodCalendar = ({ moods }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [dailyMoodData, setDailyMoodData] = useState({});
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    const grouped = {};
    moods.forEach((entry) => {
      const date = entry.timestamp.split('T')[0];
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(entry);
    });
    setDailyMoodData(grouped);
  }, [moods]);

  const renderHeader = () => {
    const dateFormat = 'MMMM yyyy';
    return (
      <div className="flex justify-between items-center mb-4">
        <button onClick={prevMonth} className="p-2 text-xl">&lt;</button>
        <div className="text-xl font-bold text-[#24305E]">{format(currentMonth, dateFormat)}</div>
        <button onClick={nextMonth} className="p-2 text-xl">&gt;</button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = 'EEE';
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="flex-1 text-center font-medium">
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }
    return <div className="flex mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    const dateFormat = 'd';

    const totalDays = [];
    let day = startDate;
    while (day <= endDate) {
      totalDays.push(day);
      day = addDays(day, 1);
    }

    return (
      <div className="grid grid-cols-7 border-t border-l divide-x divide-y">
        {totalDays.map((dayItem, index) => {
          const formattedDate = format(dayItem, dateFormat);
          const dayString = format(dayItem, 'yyyy-MM-dd');
          let emoji = '';
          if (dailyMoodData[dayString]?.length > 0) {
            const lastEntry = dailyMoodData[dayString][dailyMoodData[dayString].length - 1];
            emoji = moodToEmoji[lastEntry.primaryMood] || '';
          }

          return (
            <div
              key={index}
              className={`p-2 h-20 flex flex-col justify-center items-center cursor-pointer
                ${!isSameMonth(dayItem, monthStart) ? 'text-gray-400' : 'text-[#24305E]'}
                ${selectedDate && isSameDay(dayItem, selectedDate) ? 'bg-[#A8D0E6]' : ''}`}
              onClick={() => onDateClick(dayItem)}
            >
              <div>{formattedDate}</div>
              <div className="text-2xl">{emoji}</div>
            </div>
          );
        })}
      </div>
    );
  };

  const onDateClick = (day) => {
    setSelectedDate(day);
    const dateStr = format(day, 'yyyy-MM-dd');
    setModalData(dailyMoodData[dateStr] || null);
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderModal = () => {
    if (!modalData) return null;
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
        <div className="bg-white w-full  max-w-[20rem] rounded-lg p-6 overflow-y-auto max-h-[80vh] z-60">
          <h3 className="text-lg font-bold mb-4 text-[#24305E]">
            Mood Details for {format(selectedDate, 'MMMM d, yyyy')}
          </h3>
          <div className="space-y-4">
            {modalData.map((entry, index) => (
              <div key={index} className="border rounded-lg p-4 bg-gray-50 shadow-sm text-sm">
                <p className="mb-1">
                  <span className="font-semibold">Primary Mood:</span> {entry.primaryMood} {moodToEmoji[entry.primaryMood]}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Sub Mood:</span> {entry.subMood}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Intensity:</span> {entry.intensity}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Description:</span> {entry.description}
                </p>
                <p className="text-xs text-gray-500">{new Date(entry.timestamp).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button
              onClick={() => setModalData(null)}
              className="bg-[#A8D0E6] text-white px-6 py-2 rounded hover:bg-[#8EA9C9] transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 mt-12 sm:px-6 md:px-14">
      <h2 className="text-4xl font-bold text-center text-[#24305E] mb-4">Mood History</h2>
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      {renderModal()}
    </div>
  );
};

export default MoodCalendar;
