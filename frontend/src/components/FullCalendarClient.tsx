'use client';

import React, { useState } from 'react';

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor: string;
  borderColor: string;
  extendedProps: {
    type: 'GOAL' | 'PROJECT' | 'TASK' | 'FAVORITE_ACTIVITY' | 'SCHEDULE';
    location?: string;
    memo?: string;
    cost?: number;
    activityTypeLabel?: string;
  };
}

interface CalendarProps {
  events: CalendarEvent[];
  onDateClick?: (dateStr: string) => void;
  onDeleteEvent?: (event: CalendarEvent) => void;
}

export default function FullCalendarClient({ events, onDateClick, onDeleteEvent }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const handlePrev = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() - 1);
    else next.setDate(next.getDate() - 7);
    setCurrentDate(next);
  };

  const handleNext = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() + 1);
    else next.setDate(next.getDate() + 7);
    setCurrentDate(next);
  };

  const handleToday = () => setCurrentDate(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 日付キー生成 (YYYY-MM-DD)
  const formatDateKey = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const todayKey = formatDateKey(new Date());

  // --- カレンダー描画用日付リストの生成 ---
  const getCalendarDays = () => {
    if (viewMode === 'month') {
      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0);
      const startDayOfWeek = firstDayOfMonth.getDay();
      const totalDays = lastDayOfMonth.getDate();

      const days = [];
      for (let i = 0; i < startDayOfWeek; i++) {
        const prevDate = new Date(year, month, -startDayOfWeek + i + 1);
        days.push({ date: prevDate, isCurrentMonth: false });
      }
      for (let d = 1; d <= totalDays; d++) {
        days.push({ date: new Date(year, month, d), isCurrentMonth: true });
      }
      const remaining = 42 - days.length;
      for (let i = 1; i <= remaining; i++) {
        days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
      }
      return days;
    } else {
      // 週表示（現在の日付が含まれる週の日〜土の7日間）
      const currentDayOfWeek = currentDate.getDay();
      const days = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(currentDate);
        d.setDate(currentDate.getDate() - currentDayOfWeek + i);
        days.push({ date: d, isCurrentMonth: d.getMonth() === month });
      }
      return days;
    }
  };

  const calendarDays = getCalendarDays();

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'GOAL':
        return { label: '🎯 Goal', bg: 'bg-purple-950/80 text-purple-300 border-purple-700/60' };
      case 'PROJECT':
        return { label: '📁 Project', bg: 'bg-blue-950/80 text-blue-300 border-blue-700/60' };
      case 'TASK':
        return { label: '✧ Task', bg: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60' };
      case 'FAVORITE_ACTIVITY':
        return { label: '✦ 推し活', bg: 'bg-amber-950/80 text-amber-300 border-amber-700/60' };
      case 'SCHEDULE':
        return { label: '🗓 Schedule', bg: 'bg-orange-950/80 text-orange-300 border-orange-700/60' };
      default:
        return { label: 'イベント', bg: 'bg-slate-800 text-slate-300 border-slate-700' };
    }
  };

  return (
    <div className="w-full font-serif relative overflow-hidden bg-[#161c28] text-slate-200">
      {/* ツールバー */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 font-sans">
          <button
            onClick={handlePrev}
            className="px-3 py-1.5 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
          >
            ‹ 前へ
          </button>
          <button
            onClick={handleToday}
            className="px-3 py-1.5 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
          >
            今日
          </button>
          <button
            onClick={handleNext}
            className="px-3 py-1.5 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
          >
            次へ ›
          </button>
          <h2 className="text-xl font-bold text-amber-200 ml-3 font-serif">
            {year}年 {month + 1}月
          </h2>
        </div>

        {/* 月 / 週 切り替えボタン */}
        <div className="flex bg-[#0f141d] p-1 rounded-xl border border-slate-800 text-xs font-sans">
          <button
            onClick={() => setViewMode('month')}
            className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
              viewMode === 'month' ? 'bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            月
          </button>
          <button
            onClick={() => setViewMode('week')}
            className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
              viewMode === 'week' ? 'bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            週
          </button>
        </div>
      </div>

      {/* 曜日ヘッダー */}
      <div className="grid grid-cols-7 border-b border-slate-800 text-center font-semibold text-xs text-slate-400 py-2.5 font-sans">
        <div className="text-rose-400">日</div>
        <div>月</div>
        <div>火</div>
        <div>水</div>
        <div>木</div>
        <div>金</div>
        <div className="text-amber-300">土</div>
      </div>

      {/* 日付グリッド（月表示:6行 / 週表示:1行） */}
      <div className={`grid grid-cols-7 border-l border-t border-slate-800/80 ${viewMode === 'month' ? 'grid-rows-6 min-h-[600px]' : 'min-h-[220px]'}`}>
        {calendarDays.map((item, idx) => {
          const dateStr = formatDateKey(item.date);
          const isToday = dateStr === todayKey;
          const dayEvents = events.filter((e) => e.start === dateStr);

          return (
            <div
              key={idx}
              onClick={() => {
                if (onDateClick) onDateClick(dateStr);
              }}
              className={`border-r border-b border-slate-800/80 p-2 transition-colors cursor-pointer hover:bg-amber-400/5 ${
                item.isCurrentMonth ? 'bg-[#161c28]' : 'bg-[#0f141d]/60 text-slate-600'
              } ${viewMode === 'week' ? 'min-h-[200px]' : 'min-h-[100px]'}`}
            >
              <div className="flex justify-between items-center mb-1.5 font-sans">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                    isToday
                      ? 'bg-amber-400 text-slate-950 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                      : item.isCurrentMonth
                      ? 'text-slate-200'
                      : 'text-slate-600'
                  }`}
                >
                  {item.date.getDate()}
                </span>
              </div>

              <div className="space-y-1 max-h-[140px] overflow-y-auto custom-scrollbar font-sans">
                {dayEvents.map((event) => (
                  <button
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedEvent(event);
                    }}
                    className="w-full text-left px-2 py-1 rounded-md text-[11px] font-medium truncate shadow-xs transition hover:opacity-85 hover:scale-[1.01] cursor-pointer block border border-slate-700/50"
                    style={{
                      backgroundColor: event.backgroundColor,
                      borderColor: event.borderColor,
                      color: '#f8fafc'
                    }}
                  >
                    {event.title}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 詳細ドロワー */}
      <div
        className={`fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 transition-opacity duration-300 ${
          selectedEvent ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSelectedEvent(null)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#161c28] border-l border-slate-800 shadow-2xl z-50 p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
          selectedEvent ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {selectedEvent && (
          <>
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border font-sans ${
                    getTypeBadge(selectedEvent.extendedProps.type).bg
                  }`}
                >
                  {getTypeBadge(selectedEvent.extendedProps.type).label}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full transition cursor-pointer font-sans"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-xl font-bold text-slate-100 mb-6 leading-tight">
                {selectedEvent.title}
              </h3>

              <div className="space-y-4 text-xs font-sans">
                {/* 日時 */}
                <div className="flex items-start gap-3 text-slate-300">
                  <span className="text-amber-300 mt-0.5">🗓</span>
                  <div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">日時・期日</div>
                    <div className="font-medium text-slate-200 mt-0.5">
                      {selectedEvent.start}
                      {selectedEvent.end && ` 〜 ${selectedEvent.end}`}
                    </div>
                  </div>
                </div>

                {/* 場所 */}
                {selectedEvent.extendedProps.location && (
                  <div className="flex items-start gap-3 text-slate-300">
                    <span className="text-amber-300 mt-0.5">📍</span>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">場所 / 会場</div>
                      <div className="font-medium text-slate-200 mt-0.5">
                        {selectedEvent.extendedProps.location}
                      </div>
                    </div>
                  </div>
                )}

                {/* 費用 */}
                {selectedEvent.extendedProps.cost !== undefined &&
                  selectedEvent.extendedProps.cost !== null && (
                    <div className="flex items-start gap-3 text-slate-300">
                      <span className="text-amber-300 mt-0.5">💰</span>
                      <div>
                        <div className="text-[10px] text-slate-400 font-semibold uppercase">費用・支出</div>
                        <div className="font-medium text-amber-300 mt-0.5 font-mono">
                          ¥{selectedEvent.extendedProps.cost.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  )}

                {/* メモ */}
                {selectedEvent.extendedProps.memo && (
                  <div className="flex items-start gap-3 text-slate-300">
                    <span className="text-amber-300 mt-0.5">📝</span>
                    <div className="w-full">
                      <div className="text-[10px] text-slate-400 font-semibold uppercase mb-1">メモ・詳細</div>
                      <div className="font-normal text-slate-300 bg-[#0f141d] p-3 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed">
                        {selectedEvent.extendedProps.memo}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* フッター */}
            <div className="border-t border-slate-800 pt-4 flex gap-3 font-sans">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onDeleteEvent && selectedEvent) {
                    onDeleteEvent(selectedEvent);
                  }
                  setSelectedEvent(null);
                }}
                className="flex-1 py-2.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 font-semibold rounded-xl transition text-xs cursor-pointer border border-rose-800/40"
              >
                削除する
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedEvent(null);
                }}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition text-xs cursor-pointer border border-slate-700"
              >
                閉じる
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}