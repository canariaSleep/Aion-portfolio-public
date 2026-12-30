'use client';

import { useState, useEffect } from 'react';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://aion-backend-2fgt.onrender.com';

export type ActivityType = 'LIVE' | 'EVENT' | 'GOODS' | 'MEDIA' | 'OTHER';

export interface Idol {
  idolId: string;
  idolName: string;
}

export interface FavoriteActivity {
  favoriteActivityId: string;
  name: string;
  type: ActivityType;
  actDate?: string;
  location?: string;
  cost?: number;
  memo?: string;
  idolId?: string;
  idolName?: string;
}

const TYPE_LABELS: Record<ActivityType, { label: string; badge: string }> = {
  LIVE: { label: '✦ ライブ', badge: 'bg-rose-950/60 text-rose-300 border-rose-800/60' },
  EVENT: { label: '☽ イベント', badge: 'bg-amber-950/60 text-amber-300 border-amber-800/60' },
  GOODS: { label: '✧ グッズ', badge: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60' },
  MEDIA: { label: '📱 メディア', badge: 'bg-sky-950/60 text-sky-300 border-sky-800/60' },
  OTHER: { label: '✦ その他', badge: 'bg-slate-800 text-slate-300 border-slate-700' },
};

// 存在するユーザーIDを指定
const DEFAULT_USER_ID = '1b07426b-f3d8-4ba1-afb1-d3d359c7b39e';

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<FavoriteActivity[]>([]);
  const [idols, setIdols] = useState<Idol[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingActivity, setEditingActivity] = useState<FavoriteActivity | null>(null);

  // フォーム用ステート
  const [name, setName] = useState<string>('');
  const [type, setType] = useState<ActivityType>('LIVE');
  const [actDate, setActDate] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [cost, setCost] = useState<string>('');
  const [memo, setMemo] = useState<string>('');
  const [selectedIdolId, setSelectedIdolId] = useState<string>('');

  const fetchActivities = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/favorite-activities`);
      if (res.ok) {
        const data = await res.json();
        setActivities(data);
      }
    } catch (error) {
      console.error('Failed to fetch activities:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchIdols = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/idols`);
      if (res.ok) {
        const data = await res.json();
        setIdols(data);
      }
    } catch (error) {
      console.error('Failed to fetch idols:', error);
    }
  };

  useEffect(() => {
    fetchActivities();
    fetchIdols();
  }, []);

  const resetForm = () => {
    setName('');
    setType('LIVE');
    setActDate('');
    setLocation('');
    setCost('');
    setMemo('');
    setSelectedIdolId('');
    setShowForm(false);
    setEditingActivity(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      let url = `${API_BASE_URL}/api/favorite-activities`;
      let method = 'POST';
      let payload: Record<string, unknown> = {};

      if (editingActivity) {
        url = `${API_BASE_URL}/api/favorite-activities/${editingActivity.favoriteActivityId}`;
        method = 'PUT';
        payload = {
          name,
          type,
          actDate: actDate ? `${actDate}T00:00:00` : null,
          location: location || null,
          cost: cost ? parseInt(cost, 10) : null,
          memo: memo || null,
          idolId: selectedIdolId || null,
        };
      } else {
        payload = {
          name,
          type,
          actDate: actDate ? `${actDate}T00:00:00` : null,
          location: location || null,
          cost: cost ? parseInt(cost, 10) : null,
          memo: memo || null,
          idolId: selectedIdolId || null,
          userId: DEFAULT_USER_ID,
        };
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchActivities();
        resetForm();
      } else {
        const errorText = await res.text();
        console.error(`Failed to save activity (${res.status}):`, errorText);
      }
    } catch (error) {
      console.error('Error saving activity:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('本当にこの活動記録を削除しますか？')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/favorite-activities/${id}`, { method: 'DELETE' });
      if (res.ok) fetchActivities();
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  const openEditModal = (activity: FavoriteActivity) => {
    setEditingActivity(activity);
    setName(activity.name);
    setType(activity.type);
    setActDate(activity.actDate ? activity.actDate.slice(0, 10) : '');
    setLocation(activity.location || '');
    setCost(activity.cost ? String(activity.cost) : '');
    setMemo(activity.memo || '');
    setSelectedIdolId(activity.idolId || '');
  };

  const totalCost = activities.reduce((sum, item) => sum + (item.cost || 0), 0);

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif max-w-5xl mx-auto">
      {/* ヘッダー */}
      <header className="mb-8 border-b border-slate-800 pb-6 flex flex-wrap justify-between items-end gap-4">
        <div>
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">✦ 推し活・参戦記録</h1>
          <p className="text-xs text-slate-400 font-sans mt-1">ライブ・イベントの記憶と愛おしい軌跡のコレクション</p>
        </div>
        <button
          onClick={() => {
            if (showForm) resetForm();
            else setShowForm(true);
          }}
          className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer font-sans"
        >
          {showForm ? 'フォームを閉じる' : '✦ 新規活動記録'}
        </button>
      </header>

      {/* 累計支出カード（アンティークゴールド・手帳モチーフ） */}
      <div className="bg-[#161c28] border border-amber-500/30 rounded-2xl p-6 shadow-xl mb-8 flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-2 right-4 text-amber-200/10 text-7xl font-serif pointer-events-none select-none">✦</div>
        <div>
          <p className="text-[10px] tracking-widest text-amber-200/70 uppercase font-sans">Total Expenditure</p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-0.5">累計推し活支出 ☽</h2>
        </div>
        <div className="text-right z-10">
          <span className="text-3xl sm:text-4xl font-bold text-amber-300 font-mono tracking-tight drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
            ¥{totalCost.toLocaleString()}
          </span>
        </div>
      </div>

      {/* 新規登録フォーム */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl mb-8 space-y-4">
          <h2 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            ✦ 活動記録の記載
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">名称・タイトル *</label>
              <input
                type="text"
                required
                maxLength={500}
                placeholder="例: 全国ツアー2026 横浜アリーナ参戦"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">活動種別 *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ActivityType)}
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
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">対象の推し・アイドル</label>
              <select
                value={selectedIdolId}
                onChange={(e) => setSelectedIdolId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              >
                <option value="">指定なし</option>
                {idols.map((idol) => (
                  <option key={idol.idolId} value={idol.idolId}>
                    {idol.idolName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">日付</label>
              <input
                type="date"
                value={actDate}
                onChange={(e) => setActDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">場所 / 店舗</label>
              <input
                type="text"
                placeholder="例: 横浜アリーナ、公式オンラインショップ"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">費用 (円)</label>
              <input
                type="number"
                placeholder="例: 9800"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">感想・メモ</label>
              <textarea
                rows={3}
                placeholder="セットリストや印象に残ったことなど"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 font-sans">
            <button
              type="button"
              onClick={resetForm}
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
      )}

      {/* 活動記録一覧 */}
      {isLoading ? (
        <div className="text-center py-12 text-slate-500 font-sans">星々の記憶を読み込み中...</div>
      ) : activities.length === 0 ? (
        <div className="text-center py-12 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs font-sans">
          まだ活動記録がありません。「✦ 新規活動記録」から刻んでいきましょう ☽
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((act) => {
            const typeInfo = TYPE_LABELS[act.type] || TYPE_LABELS.OTHER;
            const displayDate = act.actDate ? act.actDate.slice(0, 10) : null;

            return (
              <div
                key={act.favoriteActivityId}
                className="bg-[#161c28] rounded-2xl border border-slate-800 p-5 shadow-lg hover:border-amber-500/30 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap font-sans">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${typeInfo.badge}`}>
                      {typeInfo.label}
                    </span>
                    {act.idolName && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/20">
                        ☽ {act.idolName}
                      </span>
                    )}
                    {displayDate && <span className="text-xs text-slate-400 font-mono">🗓 {displayDate}</span>}
                  </div>

                  <h3 className="font-bold text-lg text-slate-100">{act.name}</h3>

                  <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap font-sans">
                    {act.location && <span>📍 {act.location}</span>}
                    {act.cost !== undefined && act.cost !== null && (
                      <span className="font-semibold text-amber-300 font-mono">💰 ¥{act.cost.toLocaleString()}</span>
                    )}
                  </div>

                  {act.memo && (
                    <p className="text-xs text-slate-300 bg-[#0f141d] p-3 rounded-xl border border-slate-800/80 mt-2 whitespace-pre-wrap leading-relaxed font-sans">
                      {act.memo}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center border-t border-slate-800 sm:border-t-0 pt-2 sm:pt-0 w-full sm:w-auto justify-end font-sans">
                  <button
                    onClick={() => openEditModal(act)}
                    className="text-xs text-amber-300 hover:underline transition cursor-pointer"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(act.favoriteActivityId)}
                    className="text-xs text-rose-400 hover:underline transition cursor-pointer"
                  >
                    削除
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 編集モーダル */}
      {editingActivity && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] p-6 rounded-2xl max-w-lg w-full border border-slate-800 shadow-2xl">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 mb-4 flex items-center gap-2">
              ✦ 活動記録の編集
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">名称・タイトル *</label>
                <input
                  type="text"
                  required
                  maxLength={500}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">活動種別</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ActivityType)}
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
                    {idols.map((idol) => (
                      <option key={idol.idolId} value={idol.idolId}>
                        {idol.idolName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">日付</label>
                  <input
                    type="date"
                    value={actDate}
                    onChange={(e) => setActDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">費用 (円)</label>
                  <input
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">場所 / 店舗</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">感想・メモ</label>
                <textarea
                  rows={3}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition"
                >
                  保存する
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}