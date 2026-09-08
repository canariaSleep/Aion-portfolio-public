'use client';

import { useEffect, useState } from 'react';
import { Task } from '@/types/task';
import { getTasks, createTask, deleteTask } from '@/lib/api';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState<number>(1);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      alert('タスクの取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    try {
      await createTask({
        taskName,
        status: 'IN_PROGRESS',
        userId: '1b07426b-f3d8-4ba1-afb1-d3d359c7b39e',
        priority: Number(priority),
      });
      setTaskName('');
      setPriority(1);
      await fetchTasks();
    } catch (err) {
      alert('タスクの追加に失敗しました。');
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!confirm('このタスクを削除しますか？')) return;
    try {
      await deleteTask(taskId);
      await fetchTasks();
    } catch (err) {
      alert('タスクの削除に失敗しました。');
    }
  };

  const getPriorityBadge = (p: number) => {
    switch (Number(p)) {
      case 1:
        return (
          <span className="bg-amber-950/40 text-amber-300 border border-amber-700/50 text-[10px] px-2.5 py-0.5 rounded-full font-serif flex items-center gap-1">
            ★ 優先度・高
          </span>
        );
      case 2:
        return (
          <span className="bg-slate-800 text-amber-200/80 border border-slate-700 text-[10px] px-2.5 py-0.5 rounded-full font-serif flex items-center gap-1">
            ✦ 優先度・中
          </span>
        );
      default:
        return (
          <span className="bg-slate-900/60 text-slate-400 border border-slate-800 text-[10px] px-2.5 py-0.5 rounded-full font-serif flex items-center gap-1">
            ✧ 優先度・低
          </span>
        );
    }
  };

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* ヘッダー */}
        <header className="border-b border-slate-800 pb-4 flex justify-between items-end">
          <div>
            <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">✧ タスク管理</h1>
          </div>
          <span className="text-xs text-slate-500 font-sans tracking-widest">Tasks & Fragments</span>
        </header>

        {/* 入力フォーム */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 relative overflow-hidden"
        >
          <div className="absolute top-3 right-4 text-slate-800 text-6xl pointer-events-none select-none font-serif">✧</div>
          <h2 className="text-lg font-bold text-amber-200 flex items-center gap-2">
            ✦ 新しいタスクの追加
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">タスク名 *</label>
              <input
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="例: Naninovelのスクリプト調整"
                required
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">優先度</label>
              <select
                value={priority}
                onChange={(e) => setPriority(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              >
                <option value={1}>★ 高 (High)</option>
                <option value={2}>✦ 中 (Medium)</option>
                <option value={3}>✧ 低 (Low)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold py-2.5 rounded-xl transition cursor-pointer font-sans tracking-wider text-xs mt-2"
          >
            ✦ タスクを記録する
          </button>
        </form>

        {/* タスク一覧 */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-2">
            ☽ 刻まれたタスク一覧
          </h2>

          {loading ? (
            <p className="text-slate-500 font-sans text-center py-8">星々のデータを読み込み中...</p>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-slate-500 font-sans">
              未完了のタスクはありません ☽
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {tasks.map((task) => (
                <div
                  key={task.taskId}
                  className="bg-[#161c28] p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-md flex justify-between items-center gap-4 hover:border-amber-500/30 transition"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {getPriorityBadge(task.priority)}
                      {task.taskDeadline && (
                        <span className="text-xs text-slate-400 font-sans">
                          🗓 期限: {task.taskDeadline.slice(0, 10)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-100 truncate">{task.taskName}</h3>
                  </div>

                  <button
                    onClick={() => handleDelete(task.taskId)}
                    className="text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 border border-rose-800/40 px-3 py-1.5 rounded-xl transition cursor-pointer font-sans shrink-0"
                  >
                    削除
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}