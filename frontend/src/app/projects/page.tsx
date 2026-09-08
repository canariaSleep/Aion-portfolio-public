'use client';

import { useEffect, useState } from 'react';
import { Project } from '@/types/project';
import { getProjects, createProject, deleteProject } from '@/lib/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectName, setProjectName] = useState('');
  const [period, setPeriod] = useState('MIDDLE');

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      alert('プロジェクトの取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    try {
      await createProject({
        projectName,
        period,
        status: 'IN_PROGRESS',
        userId: '1b07426b-f3d8-4ba1-afb1-d3d359c7b39e',
      });
      setProjectName('');
      await fetchProjects();
    } catch (err) {
      alert('プロジェクトの追加に失敗しました。');
    }
  };

  const handleDelete = async (projectId: string) => {
    if (!confirm('このプロジェクトを削除しますか？')) return;
    try {
      await deleteProject(projectId);
      await fetchProjects();
    } catch (err) {
      alert('プロジェクトの削除に失敗しました。');
    }
  };

  // 期間区分のラベル表示ヘルパー
  const getPeriodLabel = (period: string) => {
    switch (period) {
      case 'SHORT':
        return '✦ 短期 (Short Term)';
      case 'MIDDLE':
        return '☽ 中期 (Medium Term)';
      case 'LONG':
        return '✧ 長期 (Long Term)';
      default:
        return period;
    }
  };

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* ヘッダー */}
        <header className="border-b border-slate-800 pb-4">
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">📁 プロジェクト管理</h1>
        </header>

        {/* 入力フォーム */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 relative overflow-hidden"
        >
          <div className="absolute top-3 right-4 text-slate-800 text-6xl pointer-events-none select-none font-serif">✦</div>
          <h2 className="text-lg font-bold text-amber-200 flex items-center gap-2">
            ✦ 新しいプロジェクトの紡ぎ出し
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">プロジェクト名 *</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="例: ノベルゲーム開発プロジェクト"
                required
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">期間区分</label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              >
                <option value="SHORT">短期 (Short Term)</option>
                <option value="MIDDLE">中期 (Medium Term)</option>
                <option value="LONG">長期 (Long Term)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold py-2.5 rounded-xl transition cursor-pointer font-sans tracking-wider text-xs mt-2"
          >
            ✦ プロジェクトを登録する
          </button>
        </form>

        {/* プロジェクト一覧 */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-2">
            ☽ 進行中のプロジェクト
          </h2>

          {loading ? (
            <p className="text-slate-500 font-sans text-center py-8">星々のデータを読み込み中...</p>
          ) : projects.length === 0 ? (
            <div className="text-center py-12 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-slate-500 font-sans">
              登録されたプロジェクトはありません ☽
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {projects.map((project) => {
                // タスクから進捗率を試算 (tasksが存在する場合)
                const tasks = (project as any).tasks || [];
                const completed = tasks.filter((t: any) => t.status === 'DONE').length;
                const progress = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

                return (
                  <div
                    key={project.projectId}
                    className="bg-[#161c28] p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-md flex justify-between items-center gap-4 hover:border-amber-500/30 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full font-sans">
                          {getPeriodLabel(project.period || '')}
                        </span>
                        {tasks.length > 0 && (
                          <span className="text-xs font-mono text-amber-200/80 font-bold">
                            {progress}% 完了
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-100">{project.projectName}</h3>
                    </div>

                    <button
                      onClick={() => handleDelete(project.projectId ||'')}
                      className="text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 border border-rose-800/40 px-3 py-1.5 rounded-xl transition cursor-pointer font-sans"
                    >
                      削除
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ✦ 飛行図：星空を舞うプロジェクトタイムライン ☽ */}
        <section className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-end border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] tracking-widest text-amber-200/60 uppercase font-sans">Flight Chart</span>
              <h2 className="text-base font-bold text-amber-200 flex items-center gap-2">
                🕊 星空を羽ばたくプロジェクト（進捗 × 期間）
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-sans">高まり ＝ 進捗率 (%)</span>
          </div>

          <div className="relative w-full h-64 bg-[#0f141d] rounded-xl border border-slate-800/80 p-4 overflow-hidden flex flex-col justify-between">
            {/* 背景のグリッドと月星飾り */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />
            <div className="absolute top-3 right-4 text-amber-200/20 text-3xl font-serif pointer-events-none">☽</div>

            {/* 高度（Y軸）の目盛りガイド */}
            <div className="absolute left-2 top-4 text-[9px] text-slate-600 font-mono">100% (飛翔)</div>
            <div className="absolute left-2 top-1/2 text-[9px] text-slate-600 font-mono">50%</div>
            <div className="absolute left-2 bottom-6 text-[9px] text-slate-600 font-mono">0% (助走)</div>

            <div className="absolute inset-x-0 top-6 border-b border-slate-800/40 border-dashed" />
            <div className="absolute inset-x-0 top-1/2 border-b border-slate-800/40 border-dashed" />
            <div className="absolute inset-x-0 bottom-8 border-b border-slate-800/40 border-dashed" />

            {/* プロジェクトの鳥（アイコン）プロットエリア */}
            <div className="relative w-full h-full pt-4 pb-8 pl-8 pr-4">
              {projects.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs text-slate-600 font-sans">
                  プロジェクトが登録されると、星空へ羽ばたきます ✦
                </div>
              ) : (
                projects.map((project, idx) => {
                  const tasks = (project as any).tasks || [];
                  const completed = tasks.filter((t: any) => t.status === 'DONE').length;
                  const progress = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : (idx * 25) % 80 + 10;

                  // 期間（SHORT/MIDDLE/LONG）に応じてX軸の位置をずらす
                  let posX = '50%';
                  if (project.period === 'SHORT') posX = `${15 + (idx * 15) % 25}%`;
                  else if (project.period === 'MIDDLE') posX = `${45 + (idx * 10) % 25}%`;
                  else if (project.period === 'LONG') posX = `${75 + (idx * 8) % 20}%`;

                  // 進捗率に応じて高さ（Y軸: bottom%）を決める (10% 〜 80%)
                  const posY = `${10 + (progress * 0.7)}%`;

                  return (
                    <div
                      key={project.projectId}
                      className="absolute transform -translate-x-1/2 transition-all duration-700 group cursor-pointer"
                      style={{ left: posX, bottom: posY }}
                    >
                      {/* 鳥/輝きのアイコン */}
                      <div className="flex flex-col items-center">
                        <span className="text-lg text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)] animate-pulse">
                          🕊✦
                        </span>
                        <div className="bg-[#161c28]/90 border border-amber-400/30 text-[10px] font-sans text-slate-200 px-2 py-0.5 rounded-full shadow-lg whitespace-nowrap mt-1 group-hover:border-amber-300 transition">
                          {project.projectName} <span className="text-amber-300 font-mono font-bold">({progress}%)</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* X軸（期間）ラベル */}
            <div className="flex justify-between text-[10px] font-sans text-slate-500 border-t border-slate-800 pt-1.5 px-4 relative z-10">
              <span>✦ 短期 (Short)</span>
              <span>☽ 中期 (Middle)</span>
              <span>✧ 長期 (Long)</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}