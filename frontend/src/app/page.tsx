'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://aion-backend-2fgt.onrender.com';

interface Task {
  taskId: string;
  taskName: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: number;
  taskDeadline: string | null;
  projectName?: string;
  instruction?: string;
}

interface Project {
  projectId: string;
  projectName: string;
  projectDeadline?: string | null;
  status?: string;
  tasks: Task[];
}

interface Goal {
  goalId: string;
  goalName: string;
  goalDeadline?: string | null;
  deadline?: string;
  projects: Project[];
}

export default function HomePage() {
  const currentUserId = "1b07426b-f3d8-4ba1-afb1-d3d359c7b39e";

  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [activeTab, setActiveTab] = useState<'today' | 'goals'>('today');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resTasks, resGoals] = await Promise.all([
        fetch(`${API_BASE_URL}/api/tasks?userId=${currentUserId}`),
        fetch(`${API_BASE_URL}/api/goals?userId=${currentUserId}`)
      ]);

      if (resTasks.ok) setTasks(await resTasks.json());
      if (resGoals.ok) setGoals(await resGoals.json());
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'DONE' ? 'TODO' : 'DONE';
    setTasks((prev) =>
      prev.map((t) => (t.taskId === taskId ? { ...t, status: newStatus as any } : t))
    );

    try {
      await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.error('Failed to update task status:', error);
      fetchData();
    }
  };

  // 直近1週間のタスク抽出
  const upcomingTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    return tasks.filter((t) => {
      if (!t.taskDeadline) return true;
      const d = new Date(t.taskDeadline);
      d.setHours(0, 0, 0, 0);
      return d >= today && d <= nextWeek;
    });
  }, [tasks]);

  const upcomingCompleted = upcomingTasks.filter((t) => t.status === 'DONE').length;
  const upcomingProgress = upcomingTasks.length > 0 ? Math.round((upcomingCompleted / upcomingTasks.length) * 100) : 0;

  // 今月締切のプロジェクト抽出
  const monthlyProjects = useMemo(() => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    const list: { goalName: string; project: Project }[] = [];
    goals.forEach((goal) => {
      (goal.projects || []).forEach((proj) => {
        if (proj.projectDeadline) {
          const d = new Date(proj.projectDeadline);
          if (d.getFullYear() === currentYear && d.getMonth() === currentMonth) {
            list.push({ goalName: goal.goalName, project: proj });
          }
        }
      });
    });
    return list;
  }, [goals]);

  const getPriorityBadge = (priority: number) => {
    switch (priority) {
      case 1:
        return <span className="bg-amber-950/40 text-amber-300 border border-amber-700/50 text-[10px] px-2 py-0.5 rounded-full font-serif">★ 優先度・高</span>;
      case 2:
        return <span className="bg-slate-800 text-amber-200/80 border border-slate-700 text-[10px] px-2 py-0.5 rounded-full font-serif">✦ 中</span>;
      default:
        return <span className="bg-slate-900/60 text-slate-400 border border-slate-800 text-[10px] px-2 py-0.5 rounded-full font-serif">✧ 低</span>;
    }
  };

  const todayDateStr = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()} . ${String(today.getMonth() + 1).padStart(2, '0')} . ${String(today.getDate()).padStart(2, '0')}`;
  }, []);

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto font-serif">
      {/* ヘッダー */}
      <header className="mb-8 border-b border-slate-800/80 pb-6 flex justify-between items-end">
        <div>
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Journal & Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1 tracking-wide">✦ ダッシュボード</h1>
        </div>
        <div className="text-right text-xs text-slate-400 font-sans tracking-widest">
          {todayDateStr}
        </div>
      </header>

      {/* トップサマリーカード */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        <div className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 text-slate-800/20 text-8xl pointer-events-none font-serif">☽</div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-amber-200/70 tracking-widest uppercase font-sans">今週の軌跡 (達成率)</span>
            <span className="text-sm font-bold text-amber-300 font-mono">{upcomingProgress}%</span>
          </div>
          <div className="text-2xl font-bold text-slate-100 my-2">
            {upcomingCompleted} <span className="text-xs font-normal text-slate-400 font-sans">/ {upcomingTasks.length} 完了</span>
          </div>
          <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden mt-3">
            <div
              className="bg-gradient-to-r from-amber-400 to-amber-200 h-1.5 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]"
              style={{ width: `${upcomingProgress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute -right-2 -bottom-2 text-slate-800/20 text-8xl pointer-events-none font-serif">✦</div>
          <span className="text-xs font-semibold text-amber-200/70 tracking-widest uppercase font-sans">今月収穫を迎えるプロジェクト</span>
          <div className="text-2xl font-bold text-slate-100 my-2">
            {monthlyProjects.length} <span className="text-xs font-normal text-slate-400 font-sans">件進行中</span>
          </div>
          <p className="text-xs text-slate-400 font-sans">全目標数: {goals.length} 件</p>
        </div>

        <div className="bg-gradient-to-br from-[#1a2332] to-[#111622] text-slate-200 p-6 rounded-2xl border border-amber-500/20 shadow-xl sm:col-span-2 lg:col-span-1 flex flex-col justify-between relative">
          <div>
            <span className="text-xs font-semibold text-amber-300/80 tracking-widest uppercase font-sans">✧ Vision & Sanctuary</span>
            <p className="text-sm font-light mt-2 leading-relaxed text-slate-300">
              月と星の導きのもと、「目標 ⊃ プロジェクト ⊃ タスク」の美しい調和を刻む。
            </p>
          </div>
          <Link
            href="/goals"
            className="mt-5 w-full py-2.5 bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/30 text-xs font-semibold rounded-xl transition cursor-pointer font-sans tracking-wider text-center block"
          >
            ✦ 目標・タスクの整頓へ
          </Link>
        </div>
      </section>

      {/* メインビュー */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* タブバー */}
          <div className="flex border-b border-slate-800 mb-6">
            <button
              onClick={() => setActiveTab('today')}
              className={`pb-3 px-5 font-medium text-sm transition-all border-b-2 cursor-pointer font-sans tracking-wide ${
                activeTab === 'today'
                  ? 'border-amber-400 text-amber-300 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              ✦ 直近1週間のタスク ({upcomingTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('goals')}
              className={`pb-3 px-5 font-medium text-sm transition-all border-b-2 cursor-pointer font-sans tracking-wide ${
                activeTab === 'goals'
                  ? 'border-amber-400 text-amber-300 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              ☽ 今月締切のプロジェクト ({monthlyProjects.length})
            </button>
          </div>

          {/* ビュー切り替え表示 */}
          {isLoading ? (
            <div className="text-center py-16 text-slate-500 font-sans">星々のデータを読み込み中...</div>
          ) : activeTab === 'today' ? (
            upcomingTasks.length === 0 ? (
              <div className="text-center py-16 bg-[#161c28]/50 rounded-2xl border border-dashed border-slate-800 text-slate-500">
                1週間以内に控えたタスクはありません ☽
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingTasks.map((task) => {
                  const isDone = task.status === 'DONE';
                  return (
                    <div
                      key={task.taskId}
                      className={`p-4 bg-[#161c28] rounded-xl border transition-all shadow-sm flex items-start gap-3.5 ${
                        isDone ? 'bg-[#121722]/60 border-slate-800/60 opacity-50' : 'border-slate-800 hover:border-amber-500/30'
                      }`}
                    >
                      <button
                        onClick={() => toggleTaskStatus(task.taskId, task.status)}
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                          isDone
                            ? 'bg-amber-400 border-amber-400 text-slate-900 font-bold'
                            : 'border-slate-700 hover:border-amber-400 bg-[#0f141d]'
                        }`}
                      >
                        {isDone && <span className="text-xs">✓</span>}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`text-sm font-medium ${
                              isDone ? 'line-through text-slate-500' : 'text-slate-100'
                            }`}
                          >
                            {task.taskName}
                          </span>
                          {getPriorityBadge(task.priority)}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-sans">
                          {task.projectName && (
                            <span className="flex items-center gap-1 text-amber-200/80 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded">
                              📁 {task.projectName}
                            </span>
                          )}
                          {task.taskDeadline ? (
                            <span>🗓 期限: {task.taskDeadline.slice(0, 10)}</span>
                          ) : (
                            <span className="italic text-slate-600">期限未設定</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            monthlyProjects.length === 0 ? (
              <div className="text-center py-16 bg-[#161c28]/50 rounded-2xl border border-dashed border-slate-800 text-slate-500">
                今月が締め切りのプロジェクトはありません ✦
              </div>
            ) : (
              <div className="space-y-4">
                {monthlyProjects.map(({ goalName, project }) => {
                  const completedTasks = (project.tasks || []).filter((t) => t.status === 'DONE').length;
                  const totalTasks = (project.tasks || []).length;
                  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

                  return (
                    <div key={project.projectId} className="bg-[#161c28] p-5 rounded-2xl border border-slate-800 shadow-md">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full font-sans">
                            🎯 Goal: {goalName}
                          </span>
                          <h3 className="text-base font-bold text-slate-100 mt-2.5">📁 {project.projectName}</h3>
                        </div>
                        {project.projectDeadline && (
                          <span className="text-xs text-amber-300 bg-amber-950/40 border border-amber-700/50 px-2.5 py-1 rounded-lg font-sans">
                            今月締切: {project.projectDeadline.slice(0, 10)}
                          </span>
                        )}
                      </div>

                      <div className="mt-4">
                        <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-sans">
                          <span>進捗状況 ({completedTasks}/{totalTasks} タスク)</span>
                          <span className="font-bold text-amber-300 font-mono">{progress}%</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3">
                          <div
                            className="bg-amber-400 h-1.5 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>

                        {totalTasks > 0 && (
                          <ul className="space-y-1.5 pl-2 border-l border-slate-800">
                            {project.tasks.map((t) => (
                              <li key={t.taskId} className="text-xs text-slate-300 flex items-center gap-2">
                                <span className="text-amber-300">{t.status === 'DONE' ? '✦' : '✧'}</span>
                                <span className={t.status === 'DONE' ? 'line-through text-slate-500' : ''}>
                                  {t.taskName}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* 右サイドバー */}
        <aside className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-md h-fit">
          <h2 className="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
            ☽ 今月の重点プロジェクト
          </h2>
          {monthlyProjects.length === 0 ? (
            <p className="text-xs text-slate-500 italic font-sans">該当するプロジェクトはありません</p>
          ) : (
            <div className="space-y-3.5">
              {monthlyProjects.map(({ project }) => {
                const completedTasks = (project.tasks || []).filter((t) => t.status === 'DONE').length;
                const totalTasks = (project.tasks || []).length;
                const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

                return (
                  <div key={project.projectId} className="p-3.5 bg-[#0f141d] rounded-xl border border-slate-800">
                    <span className="text-xs font-bold text-slate-200 block mb-1 truncate">
                      {project.projectName}
                    </span>
                    <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1.5 font-sans">
                      <span>{project.projectDeadline?.slice(0, 10)} まで</span>
                      <span className="font-semibold text-amber-300 font-mono">{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5">
                      <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}