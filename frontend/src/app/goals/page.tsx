'use client';

import { useState, useEffect } from 'react';

// 型定義
interface Task {
  taskId: string;
  taskName: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: number;
  taskDeadline: string | null;
  instruction?: string;
}

interface Project {
  projectId: string;
  projectName: string;
  period: 'LONG' | 'MIDDLE' | 'SHORT';
  status: 'PLANNING' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED' | 'CANCELLED';
  projectDeadline: string | null;
  tasks: Task[];
}

interface Goal {
  goalId: string;
  goalName: string;
  goalDeadline: string | null;
  type: string;
  projects: Project[];
}

export default function GoalsPage() {
  const currentUserId = '1b07426b-f3d8-4ba1-afb1-d3d359c7b39e';

  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 新規追加モーダル状態
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState<string | null>(null); // goalId
  const [showTaskModal, setShowTaskModal] = useState<string | null>(null); // projectId

  // 編集モーダル状態
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // 1. Goal フォーム状態
  const [goalForm, setGoalForm] = useState({ name: '', type: 'LIFE', deadline: '' });

  // 2. Project フォーム状態
  const [projectForm, setProjectForm] = useState({
    name: '',
    status: 'PLANNING' as 'PLANNING' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED' | 'CANCELLED',
    period: 'LONG' as 'LONG' | 'MIDDLE' | 'SHORT',
    deadline: '',
  });

  // 3. Task フォーム状態
  const [taskForm, setTaskForm] = useState({
    name: '',
    priority: 2,
    status: 'TODO' as 'TODO' | 'IN_PROGRESS' | 'DONE',
    deadline: '',
    instruction: '',
  });

  useEffect(() => {
    fetchGoalsHierarchy();
  }, []);

  const fetchGoalsHierarchy = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`http://192.168.150.157:8080/api/goals?userId=${currentUserId}`);
      if (res.ok) {
        const data = await res.json();
        setGoals(data);
      }
    } catch (error) {
      console.error('Failed to fetch goals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTaskStatus = async (projectId: string, task: Task) => {
    const newStatus = task.status === 'DONE' ? 'TODO' : 'DONE';
    
    // UIを先行して更新
    setGoals((prev) =>
      prev.map((goal) => ({
        ...goal,
        projects: (goal.projects || []).map((proj) => {
          if (proj.projectId !== projectId) return proj;
          return {
            ...proj,
            tasks: (proj.tasks || []).map((t) =>
              t.taskId === task.taskId ? { ...t, status: newStatus as any } : t
            ),
          };
        }),
      }))
    );

    // APIへ更新送信
    try {
      await fetch(`http://192.168.150.157:8080/api/tasks/${task.taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskName: task.taskName,
          status: newStatus,
          priority: task.priority,
          taskDeadline: task.taskDeadline,
          instruction: task.instruction || '',
        }),
      });
    } catch (error) {
      console.error('Failed to update task status:', error);
      fetchGoalsHierarchy();
    }
  };

  // --- Goal の追加・更新 ---
  const handleSaveGoal = async () => {
    if (!goalForm.name.trim()) return;

    try {
      const isEdit = !!editingGoal;
      const url = isEdit
        ? `http://192.168.150.157:8080/api/goals/${editingGoal.goalId}`
        : 'http://192.168.150.157:8080/api/goals';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        goalName: goalForm.name,
        type: goalForm.type || 'LIFE',
        status: 'TODO',
        goalDeadline: goalForm.deadline || null,
        userId: currentUserId,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchGoalsHierarchy();
        closeGoalModal();
      }
    } catch (error) {
      console.error('Error saving goal:', error);
    }
  };

  // --- Project の追加・更新 ---
  const handleSaveProject = async () => {
    if (!projectForm.name.trim()) return;

    try {
      const isEdit = !!editingProject;
      const url = isEdit
        ? `http://192.168.150.157:8080/api/projects/${editingProject.projectId}`
        : 'http://192.168.150.157:8080/api/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        projectName: projectForm.name,
        goalId: isEdit ? undefined : showProjectModal,
        status: projectForm.status,
        projectDeadline: projectForm.deadline || null,
        period: projectForm.period,
        userId: currentUserId,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchGoalsHierarchy();
        closeProjectModal();
      }
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  // --- Task の追加・更新 ---
  const handleSaveTask = async () => {
    if (!taskForm.name.trim()) return;

    try {
      const isEdit = !!editingTask;
      const url = isEdit
        ? `http://192.168.150.157:8080/api/tasks/${editingTask.taskId}`
        : 'http://192.168.150.157:8080/api/tasks';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        taskName: taskForm.name,
        projectId: isEdit ? undefined : showTaskModal,
        priority: taskForm.priority || 1,
        status: taskForm.status || 'TODO',
        instruction: taskForm.instruction || '',
        userId: currentUserId,
        taskDeadline: taskForm.deadline || null,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchGoalsHierarchy();
        closeTaskModal();
      }
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  // モーダルオープン関数（編集用）
  const openEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setGoalForm({
      name: goal.goalName,
      type: goal.type,
      deadline: goal.goalDeadline ? goal.goalDeadline.slice(0, 10) : '',
    });
  };

  const openEditProject = (project: Project) => {
    setEditingProject(project);
    setProjectForm({
      name: project.projectName,
      status: project.status,
      period: project.period,
      deadline: project.projectDeadline ? project.projectDeadline.slice(0, 10) : '',
    });
  };

  const openEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskForm({
      name: task.taskName,
      priority: task.priority,
      status: task.status,
      deadline: task.taskDeadline ? task.taskDeadline.slice(0, 10) : '',
      instruction: task.instruction || '',
    });
  };

  // クローズ処理
  const closeGoalModal = () => {
    setShowGoalModal(false);
    setEditingGoal(null);
    setGoalForm({ name: '', type: 'LIFE', deadline: '' });
  };

  const closeProjectModal = () => {
    setShowProjectModal(null);
    setEditingProject(null);
    setProjectForm({ name: '', status: 'PLANNING', period: 'MIDDLE', deadline: '' });
  };

  const closeTaskModal = () => {
    setShowTaskModal(null);
    setEditingTask(null);
    setTaskForm({ name: '', priority: 2, status: 'TODO', deadline: '', instruction: '' });
  };

  // 削除処理
  const handleDeleteGoal = async (goalId: string) => {
    if (!confirm('本当に削除しますか？')) return;
    try {
      const res = await fetch(`http://192.168.150.157:8080/api/goals/${goalId}`, { method: 'DELETE' });
      if (res.ok) fetchGoalsHierarchy();
    } catch (error) {
      console.error('Error deleting goal:', error);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('本当に削除しますか？')) return;
    try {
      const res = await fetch(`http://192.168.150.157:8080/api/projects/${projectId}`, { method: 'DELETE' });
      if (res.ok) fetchGoalsHierarchy();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleDeleteTasks = async (taskId: string) => {
    if (!confirm('本当に削除しますか？')) return;
    try {
      const res = await fetch(`http://192.168.150.157:8080/api/tasks/${taskId}`, { method: 'DELETE' });
      if (res.ok) fetchGoalsHierarchy();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const getPriorityBadge = (priority: number) => {
    switch (priority) {
      case 1:
        return <span className="bg-amber-950/60 text-amber-300 border border-amber-700/60 text-[10px] px-1.5 py-0.5 rounded font-sans font-semibold">★ 高</span>;
      case 2:
        return <span className="bg-slate-800 text-amber-200/80 border border-slate-700 text-[10px] px-1.5 py-0.5 rounded font-sans font-semibold">✦ 中</span>;
      default:
        return <span className="bg-slate-900/60 text-slate-400 border border-slate-800 text-[10px] px-1.5 py-0.5 rounded font-sans font-semibold">✧ 低</span>;
    }
  };

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif max-w-5xl mx-auto">
      {/* ヘッダー */}
      <header className="flex flex-wrap justify-between items-end gap-4 mb-8 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">🎯 目標・プロジェクト管理</h1>
          <p className="text-xs text-slate-400 font-sans mt-1">夢や志を階層（目標 → 計画 → 実行）で紐解く手帳</p>
        </div>
        <button
          onClick={() => setShowGoalModal(true)}
          className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer font-sans"
        >
          ✦ 新しい目標を追加
        </button>
      </header>

      {/* 目標ツリー一覧 */}
      {isLoading ? (
        <div className="text-center py-12 text-slate-500 font-sans">星々の目標データを読み込み中...</div>
      ) : goals.length === 0 ? (
        <div className="text-center py-12 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs font-sans">
          目標がありません。「✦ 新しい目標を追加」から紡ぎ出しましょう ☽
        </div>
      ) : (
        <div className="space-y-6">
          {goals.map((goal) => {
            const allTasks = (goal.projects ?? []).flatMap((p) => p.tasks ?? []);
            const completedTasks = allTasks.filter((t) => t.status === 'DONE');
            const goalProgress = allTasks.length > 0 ? Math.round((completedTasks.length / allTasks.length) * 100) : 0;

            return (
              <div key={goal.goalId} className="bg-[#161c28] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
                {/* 階層1: Goal */}
                <div className="p-5 bg-[#161c28] border-b border-slate-800/80">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div
                      onClick={() => openEditGoal(goal)}
                      className="flex items-center gap-2 cursor-pointer group flex-1"
                    >
                      <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-2.5 py-1 rounded-lg font-sans group-hover:bg-amber-400/30 transition">
                        ✦ {goal.type}
                      </span>
                      <h2 className="text-lg font-bold text-slate-100 group-hover:text-amber-300 transition flex items-center gap-2">
                        {goal.goalName}
                        <span className="text-xs text-slate-500 font-sans opacity-0 group-hover:opacity-100 transition">✏️ 編集</span>
                      </h2>
                    </div>

                    <div className="flex items-center gap-3 font-sans">
                      {goal.goalDeadline && (
                        <span className="text-xs text-slate-400">🗓 期限: {goal.goalDeadline}</span>
                      )}
                      <button
                        onClick={() => handleDeleteGoal(goal.goalId)}
                        className="text-xs text-rose-400 hover:underline px-2 py-1 rounded-lg transition cursor-pointer"
                      >
                        削除
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-3 font-sans">
                    <div className="flex-1 bg-[#0f141d] rounded-full h-2 overflow-hidden border border-slate-800">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-amber-300 h-2 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(251,191,36,0.4)]"
                        style={{ width: `${goalProgress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-300">{goalProgress}%</span>
                  </div>
                </div>

                {/* 階層2: Projects */}
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-center mb-1 font-sans">
                    <span className="text-[10px] tracking-widest text-slate-400 uppercase">所属プロジェクト</span>
                    <button
                      onClick={() => setShowProjectModal(goal.goalId)}
                      className="text-xs font-semibold text-amber-300 hover:underline transition cursor-pointer"
                    >
                      ✦ プロジェクト追加
                    </button>
                  </div>

                  {(goal.projects ?? []).length === 0 ? (
                    <p className="text-xs text-slate-500 font-sans italic py-2">プロジェクト未登録 ☽</p>
                  ) : (
                    goal.projects.map((project) => {
                      const projCompleted = (project.tasks ?? []).filter((t) => t.status === 'DONE').length;
                      const projProgress =
                        (project.tasks ?? []).length > 0 ? Math.round((projCompleted / project.tasks.length) * 100) : 0;

                      return (
                        <div
                          key={project.projectId}
                          className="bg-[#0f141d]/70 p-4 rounded-xl border border-slate-800/80 border-l-4 border-l-amber-400/80"
                        >
                          <div className="flex justify-between items-center mb-1">
                            <h3
                              onClick={() => openEditProject(project)}
                              className="text-sm font-bold text-slate-200 hover:text-amber-300 cursor-pointer flex items-center gap-2 group"
                            >
                              <span>📁 {project.projectName}</span>
                              <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition font-sans">✏️</span>
                              {project.projectDeadline && (
                                <span className="text-[11px] font-normal text-slate-400 font-sans">({project.projectDeadline} まで)</span>
                              )}
                            </h3>

                            <div className="flex items-center gap-3 font-sans">
                              <button
                                onClick={() => setShowTaskModal(project.projectId)}
                                className="text-xs text-amber-300 hover:underline font-medium cursor-pointer"
                              >
                                ✧ タスク追加
                              </button>
                              <button
                                onClick={() => handleDeleteProject(project.projectId)}
                                className="text-xs text-rose-400 hover:underline transition cursor-pointer"
                              >
                                削除
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 mb-3 font-sans">
                            <div className="flex-1 bg-[#161c28] rounded-full h-1.5 border border-slate-800">
                              <div
                                className="bg-amber-400 h-1.5 rounded-full transition-all duration-300"
                                style={{ width: `${projProgress}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-mono font-bold text-amber-300/80">{projProgress}%</span>
                          </div>

                          {/* 階層3: Tasks */}
                          {(project.tasks ?? []).length === 0 ? (
                            <p className="text-xs text-slate-500 font-sans pl-2">タスク未登録</p>
                          ) : (
                            <ul className="space-y-2 pl-2">
                              {project.tasks.map((task) => {
                                const isDone = task.status === 'DONE';
                                return (
                                  <li key={task.taskId} className="flex items-center gap-2 text-xs group font-sans">
                                    <div className="flex items-center gap-2 flex-1 min-w-0">
                                      <button
                                        onClick={() => toggleTaskStatus(project.projectId, task)}
                                        className={`w-4 h-4 rounded border flex items-center justify-center transition cursor-pointer shrink-0 ${
                                          isDone
                                            ? 'bg-amber-400 border-amber-400 text-slate-950 font-bold'
                                            : 'border-slate-700 bg-[#161c28] hover:border-amber-400/60'
                                        }`}
                                      >
                                        {isDone && '✓'}
                                      </button>
                                      
                                      <span
                                        onClick={() => openEditTask(task)}
                                        className={`flex-1 cursor-pointer hover:text-amber-300 truncate font-serif ${
                                          isDone ? 'line-through text-slate-500' : 'text-slate-200'
                                        }`}
                                      >
                                        {task.taskName}
                                      </span>

                                      {getPriorityBadge(task.priority)}

                                      {task.taskDeadline && (
                                        <span className="text-[10px] text-slate-400 shrink-0 font-mono">🗓 {task.taskDeadline}</span>
                                      )}
                                    </div>

                                    <button
                                      onClick={() => openEditTask(task)}
                                      className="text-[11px] text-slate-400 hover:text-amber-300 px-1 py-0.5 transition cursor-pointer shrink-0"
                                    >
                                      詳細/編集
                                    </button>
                                    <button
                                      onClick={() => handleDeleteTasks(task.taskId)}
                                      className="text-[11px] text-rose-400 hover:underline px-1 transition cursor-pointer shrink-0"
                                    >
                                      ✕ 削除
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 1. Goal 追加 / 編集モーダル */}
      {(showGoalModal || editingGoal) && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] rounded-2xl p-6 max-w-md w-full border border-slate-800 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2">
              ✦ {editingGoal ? '目標 (Goal) の詳細・編集' : '新しい目標 (Goal) の追加'}
            </h3>

            <div className="font-sans space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">目標名 *</label>
                <input
                  type="text"
                  placeholder="例: 体脂肪率21%達成"
                  value={goalForm.name}
                  onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">カテゴリー / タイプ</label>
                  <select
                    value={goalForm.type}
                    onChange={(e) => setGoalForm({ ...goalForm, type: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  >
                    <option value="RESEARCH">研究</option>
                    <option value="JOB_HUNTING">就活</option>
                    <option value="LIFE">人生</option>
                    <option value="HOBBY">趣味</option>
                    <option value="OTHER">その他</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">目標達成期限</label>
                  <input
                    type="date"
                    value={goalForm.deadline}
                    onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 font-sans">
              <button
                type="button"
                onClick={closeGoalModal}
                className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={handleSaveGoal}
                className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition"
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Project 追加 / 編集モーダル */}
      {(showProjectModal || editingProject) && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] rounded-2xl p-6 max-w-md w-full border border-slate-800 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2">
              ✦ {editingProject ? 'プロジェクトの詳細・編集' : 'プロジェクトの追加'}
            </h3>

            <div className="font-sans space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">プロジェクト名 *</label>
                <input
                  type="text"
                  placeholder="例: 3ヶ月ボディメイク計画"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">ステータス</label>
                  <select
                    value={projectForm.status}
                    onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  >
                    <option value="PLANNING">計画中 (未着手)</option>
                    <option value="IN_PROGRESS">進行中</option>
                    <option value="BLOCKED">保留・ブロック中</option>
                    <option value="DONE">完了</option>
                    <option value="CANCELLED">キャンセル</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">期間区分</label>
                  <select
                    value={projectForm.period}
                    onChange={(e) => setProjectForm({ ...projectForm, period: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  >
                    <option value="LONG">長期</option>
                    <option value="MIDDLE">中期</option>
                    <option value="SHORT">短期</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="text-xs font-semibold text-slate-400 block mb-1">完了予定日</label>
                  <input
                    type="date"
                    value={projectForm.deadline}
                    onChange={(e) => setProjectForm({ ...projectForm, deadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 font-sans">
              <button
                type="button"
                onClick={closeProjectModal}
                className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={handleSaveProject}
                className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition"
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Task 追加 / 編集モーダル */}
      {(showTaskModal || editingTask) && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] rounded-2xl p-6 max-w-md w-full border border-slate-800 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2">
              ✦ {editingTask ? 'タスクの詳細・編集' : 'タスクの追加'}
            </h3>

            <div className="font-sans space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">タスク名 *</label>
                <input
                  type="text"
                  placeholder="例: ダンベル胸トレ (5kg)"
                  value={taskForm.name}
                  onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">優先度</label>
                  <select
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: Number(e.target.value) })}
                    className="w-full px-2.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  >
                    <option value={1}>★ 高 (1)</option>
                    <option value={2}>✦ 中 (2)</option>
                    <option value={3}>✧ 低 (3)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">ステータス</label>
                  <select
                    value={taskForm.status}
                    onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value as any })}
                    className="w-full px-2.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  >
                    <option value="TODO">未完了</option>
                    <option value="IN_PROGRESS">進行中</option>
                    <option value="DONE">完了</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">実行日/期限</label>
                  <input
                    type="date"
                    value={taskForm.deadline}
                    onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })}
                    className="w-full px-2 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">メモ / 詳細指示</label>
                <textarea
                  rows={3}
                  placeholder="手順やリンクなど詳細メモを入力できます"
                  value={taskForm.instruction}
                  onChange={(e) => setTaskForm({ ...taskForm, instruction: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 font-sans">
              <button
                type="button"
                onClick={closeTaskModal}
                className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
              >
                キャンセル
              </button>
              <button
                type="button"
                disabled={!taskForm.name.trim()}
                onClick={handleSaveTask}
                className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition disabled:opacity-50"
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}