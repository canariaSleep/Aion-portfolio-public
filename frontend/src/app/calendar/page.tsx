'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';

const FullCalendarClient = dynamic(
  () => import('@/components/FullCalendarClient'),
  { ssr: false }
);

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor: string;
  borderColor: string;
  textColor?: string;
  extendedProps: {
    type: 'GOAL' | 'PROJECT' | 'TASK' | 'FAVORITE_ACTIVITY' | 'SCHEDULE';
    location?: string;
    memo?: string;
    cost?: number;
  };
}

export default function CalendarPage() {
  const currentUserId = "1b07426b-f3d8-4ba1-afb1-d3d359c7b39e";

  const [goals, setGoals] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [idols, setIdols] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('ALL');

  // モーダル・入力フォーム用ステート
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [addType, setAddType] = useState<string>('FAVORITE_ACTIVITY');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [cost, setCost] = useState('');
  const [memo, setMemo] = useState('');
  const [selectedIdolId, setSelectedIdolId] = useState('');
  const [activityType, setActivityType] = useState('LIVE');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setIsLoading(true);
      const [goalsRes, schedulesRes, activitiesRes, idolsRes] = await Promise.all([
        fetch(`http://192.168.150.157:8080/api/goals?userId=${currentUserId}`),
        fetch(`http://192.168.150.157:8080/api/schedules?userId=${currentUserId}`),
        fetch(`http://192.168.150.157:8080/api/favorite-activities`),
        fetch(`http://192.168.150.157:8080/api/idols`)
      ]);

      if (goalsRes.ok) setGoals(await goalsRes.json());
      if (schedulesRes.ok) setSchedules(await schedulesRes.json());
      if (activitiesRes.ok) setActivities(await activitiesRes.json());
      if (idolsRes.ok) setIdols(await idolsRes.json());
    } catch (error) {
      console.error('Failed to fetch calendar data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const allEvents = useMemo(() => {
    const events: CalendarEvent[] = [];

    const formatEventDate = (dateVal: any): string | null => {
      if (!dateVal) return null;
      if (typeof dateVal === 'string') return dateVal.slice(0, 10);
      if (Array.isArray(dateVal) && dateVal.length >= 3) {
        const yyyy = dateVal[0];
        const mm = String(dateVal[1]).padStart(2, '0');
        const dd = String(dateVal[2]).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
      }
      return null;
    };

    // Goals / Projects / Tasks
    (goals ?? []).forEach((goal) => {
      if (!goal) return;

      const rawGoalDate = goal.goalDeadline || goal.deadline || goal.targetDate;
      const goalDate = formatEventDate(rawGoalDate);
      if (goalDate) {
        events.push({
          id: `goal-${goal.goalId || goal.id}`,
          title: `🎯 [Goal] ${goal.goalName || goal.title || ''}`,
          start: goalDate,
          backgroundColor: '#4c1d95',
          borderColor: '#7c3aed',
          textColor: '#fef3c7',
          extendedProps: {
            type: 'GOAL',
            memo: goal.memo || goal.description,
          }
        });
      }

      const projectsList = goal.projects || goal.projectList || [];
      projectsList.forEach((project: any) => {
        if (!project) return;

        const rawProjDate = project.projectDeadline || project.deadline || project.endDate;
        const projDate = formatEventDate(rawProjDate);
        if (projDate) {
          events.push({
            id: `proj-${project.projectId || project.id}`,
            title: `📁 [Project] ${project.projectName || project.name || ''}`,
            start: projDate,
            backgroundColor: '#1e3a8a',
            borderColor: '#3b82f6',
            textColor: '#e0f2fe',
            extendedProps: {
              type: 'PROJECT',
              memo: project.memo || project.description,
            }
          });
        }

        const tasksList = project.tasks || project.taskList || [];
        tasksList.forEach((task: any) => {
          if (!task) return;

          const rawTaskDate = task.taskDeadline || task.deadline || task.dueDate;
          const taskDate = formatEventDate(rawTaskDate);
          if (taskDate) {
            events.push({
              id: `task-${task.taskId || task.id}`,
              title: `✧ ${task.taskName || task.name || ''}`,
              start: taskDate,
              backgroundColor: '#064e3b',
              borderColor: '#10b981',
              textColor: '#d1fae5',
              extendedProps: {
                type: 'TASK',
                memo: task.memo || task.description,
              }
            });
          }
        });
      });
    });

    // Schedules
    (schedules ?? []).forEach((sched) => {
      if (!sched) return;
      const schedDate = formatEventDate(sched.startDate || sched.actDate);
      if (schedDate) {
        events.push({
          id: `sched-${sched.scheduleId || sched.id}`,
          title: `🗓 ${sched.scheduleTitle || sched.title || ''}`,
          start: schedDate,
          end: formatEventDate(sched.endDate) || undefined,
          backgroundColor: '#7c2d12',
          borderColor: '#ea580c',
          textColor: '#ffedd5',
          extendedProps: {
            type: 'SCHEDULE',
            location: sched.location,
            memo: sched.memo || sched.description,
          }
        });
      }
    });

    // Favorite Activities (推し活)
    (activities ?? []).forEach((act) => {
      if (!act) return;
      const actDate = formatEventDate(act.actDate || act.eventDate);
      if (actDate) {
        events.push({
          id: `act-${act.favoriteActivityId || act.id}`,
          title: `✦ ${act.name || ''}${act.idolName ? ` (${act.idolName})` : ''}`,
          start: actDate,
          backgroundColor: '#78350f',
          borderColor: '#f59e0b',
          textColor: '#fef3c7',
          extendedProps: {
            type: 'FAVORITE_ACTIVITY',
            location: act.location,
            cost: act.cost,
            memo: act.memo,
          }
        });
      }
    });

    return events;
  }, [goals, schedules, activities]);
  
  const filteredEvents = useMemo(() => {
    if (filterType === 'ALL') return allEvents;
    return allEvents.filter(e => e.extendedProps.type === filterType);
  }, [allEvents, filterType]);

  const handleDateClick = (dateStr: string) => {
    setSelectedDate(dateStr);
    if (filterType !== 'ALL') {
      setAddType(filterType);
    } else {
      setAddType('FAVORITE_ACTIVITY');
    }
  };

  const resetModal = () => {
    setSelectedDate(null);
    setTitle('');
    setLocation('');
    setCost('');
    setMemo('');
    setSelectedIdolId('');
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedDate) return;

    try {
      if (addType === 'FAVORITE_ACTIVITY') {
        const payload = {
          name: title,
          type: activityType,
          actDate: `${selectedDate}T00:00:00`,
          location: location || null,
          cost: cost ? parseInt(cost, 10) : null,
          memo: memo || null,
          idolId: selectedIdolId || null,
          userId: currentUserId,
        };
        await fetch('http://192.168.150.157:8080/api/favorite-activities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else if (addType === 'SCHEDULE') {
        const payload = {
          scheduleTitle: title,
          startDate: `${selectedDate}T09:00:00`,
          location: location || null,
          userId: currentUserId,
        };
        await fetch('http://192.168.150.157:8080/api/schedules', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      await fetchAllData();
      resetModal();
    } catch (error) {
      console.error('Failed to create event:', error);
    }
  };

  const handleDeleteEvent = async (event: CalendarEvent) => {
    if (!confirm(`「${event.title}」を削除しますか？`)) return;

    try {
      const { type } = event.extendedProps;
      const rawId = event.id.replace(/^(act|sched|goal|proj|task)-/, '');

      let url = '';
      if (type === 'FAVORITE_ACTIVITY') {
        url = `http://192.168.150.157:8080/api/favorite-activities/${rawId}`;
      } else if (type === 'SCHEDULE') {
        url = `http://192.168.150.157:8080/api/schedules/${rawId}`;
      } else if (type === 'GOAL') {
        url = `http://192.168.150.157:8080/api/goals/${rawId}`;
      }

      if (url) {
        const res = await fetch(url, { method: 'DELETE' });
        if (res.ok) {
          await fetchAllData();
        }
      }
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif max-w-7xl mx-auto">
      {/* ヘッダー */}
      <header className="flex flex-wrap justify-between items-end gap-4 mb-8 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">☽ 統合カレンダー</h1>
          <p className="text-xs text-slate-400 font-sans mt-1">日付を選択して星々の記録を追加・整頓</p>
        </div>

        {/* フィルターボタン群 */}
        <div className="flex flex-wrap gap-1.5 bg-[#161c28] p-1.5 rounded-2xl border border-slate-800 text-xs font-sans">
          {[
            { id: 'ALL', label: 'すべて表示' },
            { id: 'GOAL', label: '🎯 Goal' },
            { id: 'PROJECT', label: '📁 Project' },
            { id: 'TASK', label: '✧ Task' },
            { id: 'FAVORITE_ACTIVITY', label: '✦ 推し活' },
            { id: 'SCHEDULE', label: '🗓 Schedule' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                filterType === tab.id
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* カレンダー本体エリア */}
      <div className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl">
        {isLoading ? (
          <div className="text-center py-20 text-slate-500 font-sans">星々のカレンダーを読み込み中...</div>
        ) : (
          <FullCalendarClient
            events={filteredEvents}
            onDateClick={handleDateClick}
            onDeleteEvent={handleDeleteEvent}
          />
        )}
      </div>

      {/* 新規登録モーダル */}
      {selectedDate && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] p-6 rounded-2xl max-w-md w-full border border-slate-800 shadow-2xl">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 mb-4 flex justify-between items-center">
              <span>🗓 予定の記載 ({selectedDate})</span>
            </h3>

            <form onSubmit={handleCreateEvent} className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">予定の種類</label>
                <select
                  value={addType}
                  onChange={(e) => setAddType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                >
                  <option value="FAVORITE_ACTIVITY">✦ 推し活・参戦記録</option>
                  <option value="SCHEDULE">🗓 通常スケジュール</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">タイトル *</label>
                <input
                  type="text"
                  required
                  placeholder={addType === 'FAVORITE_ACTIVITY' ? '例: 横浜アリーナ参戦' : '例: 打合せ'}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              {addType === 'FAVORITE_ACTIVITY' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">活動種別</label>
                      <select
                        value={activityType}
                        onChange={(e) => setActivityType(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                      >
                        <option value="LIVE">ライブ</option>
                        <option value="EVENT">イベント</option>
                        <option value="GOODS">グッズ</option>
                        <option value="MEDIA">メディア</option>
                        <option value="OTHER">その他</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">推し・アイドル</label>
                      <select
                        value={selectedIdolId}
                        onChange={(e) => setSelectedIdolId(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                      >
                        <option value="">指定なし</option>
                        {idols.map((idol: any) => (
                          <option key={idol.idolId} value={idol.idolId}>
                            {idol.idolName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">費用 (円)</label>
                    <input
                      type="number"
                      placeholder="例: 9800"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">場所</label>
                <input
                  type="text"
                  placeholder="例: 横浜アリーナ"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetModal}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition"
                >
                  登録する
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}