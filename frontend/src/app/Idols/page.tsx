'use client';

import { useState, useEffect } from 'react';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://aion-backend-2fgt.onrender.com';

export interface IdolGroup {
  groupId: string;
  groupName: string;
}

export interface IdolGroupMembership {
  groupName?: string;
  group?: {
    groupId?: string;
    groupName?: string;
  };
}

export interface Idol {
  idolId: string;
  idolName: string;
  memberColor?: string;
  birthDate?: string;
  birthTime?: string;
  birthplace?: string;
  imageUrl?: string;
  snsAccount?: string;
  groupMemberships?: IdolGroupMembership[];
  createdAt?: string;
  updatedAt?: string;
}

export default function IdolsPage() {
  const [idols, setIdols] = useState<Idol[]>([]);
  const [groups, setGroups] = useState<IdolGroup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // アイドル新規登録用ステート
  const [newIdolName, setNewIdolName] = useState<string>('');
  const [memberColor, setMemberColor] = useState<string>('#fbbf24');
  const [birthDate, setBirthDate] = useState<string>('');
  const [birthTime, setBirthTime] = useState<string>('');
  const [birthplace, setBirthplace] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [snsAccount, setSnsAccount] = useState<string>('');
  const [selectedGroupIds, setSelectedGroupIds] = useState<string[]>([]);
  const [showIdolForm, setShowIdolForm] = useState<boolean>(false);

  // グループ新規登録用ステート
  const [newGroupName, setNewGroupName] = useState<string>('');
  const [showGroupForm, setShowGroupForm] = useState<boolean>(false);

  // 編集用モーダルステート
  const [editingIdol, setEditingIdol] = useState<Idol | null>(null);
  const [editingGroup, setEditingGroup] = useState<IdolGroup | null>(null);

  // データ取得
  const fetchIdols = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/idols`);
      if (res.ok) {
        const data = await res.json();
        setIdols(data);
      }
    } catch (error) {
      console.error('Failed to fetch idols:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchGroups = async () => {
    try {
      // 修正: await を追加
      const res = await fetch(`${API_BASE_URL}/api/groups`);
      if (res.ok) {
        const data = await res.json();
        setGroups(data);
      }
    } catch (error) {
      console.error('Failed to fetch groups:', error);
    }
  };

  useEffect(() => {
    fetchIdols();
    fetchGroups();
  }, []);

  const handleGroupToggle = (groupId: string, setFn = setSelectedGroupIds) => {
    setFn((prev) =>
      prev.includes(groupId) ? prev.filter((id) => id !== groupId) : [...prev, groupId]
    );
  };

  // --- アイドル操作 ---
  const handleAddIdol = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdolName.trim()) return;

    try {
      const payload = {
        idolName: newIdolName,
        memberColor: memberColor || null,
        birthDate: birthDate || null,
        birthTime: birthTime ? `${birthTime}:00` : null,
        birthplace: birthplace || null,
        imageUrl: imageUrl || null,
        snsAccount: snsAccount || null,
        groupIds: selectedGroupIds,
      };

      // 修正: バッククォートに変更
      const res = await fetch(`${API_BASE_URL}/api/idols`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchIdols();
        setNewIdolName('');
        setMemberColor('#fbbf24');
        setBirthDate('');
        setBirthTime('');
        setBirthplace('');
        setImageUrl('');
        setSnsAccount('');
        setSelectedGroupIds([]);
        setShowIdolForm(false);
      }
    } catch (error) {
      console.error('Error adding idol:', error);
    }
  };

  const handleUpdateIdol = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIdol || !editingIdol.idolName.trim()) return;

    try {
      const payload = {
        idolName: editingIdol.idolName,
        memberColor: editingIdol.memberColor || null,
        birthDate: editingIdol.birthDate || null,
        birthTime: editingIdol.birthTime
          ? editingIdol.birthTime.length === 5
            ? `${editingIdol.birthTime}:00`
            : editingIdol.birthTime
          : null,
        birthplace: editingIdol.birthplace || null,
        imageUrl: editingIdol.imageUrl || null,
        snsAccount: editingIdol.snsAccount || null,
        groupIds: selectedGroupIds,
      };

      const res = await fetch(`${API_BASE_URL}/api/idols/${editingIdol.idolId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchIdols();
        setEditingIdol(null);
      } else {
        console.error('Failed to update idol:', res.statusText);
      }
    } catch (error) {
      console.error('Error updating idol:', error);
    }
  };

  const handleDeleteIdol = async (idolId: string) => {
    if (!confirm('本当に削除しますか？')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/idols/${idolId}`, { method: 'DELETE' });
      if (res.ok) await fetchIdols();
    } catch (error) {
      console.error('Error deleting idol:', error);
    }
  };

  // --- グループ操作 ---
  const handleAddGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    try {
      // 修正: バッククォートに変更
      const res = await fetch(`${API_BASE_URL}/api/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupName: newGroupName }),
      });

      if (res.ok) {
        const createdGroup: IdolGroup = await res.json();
        await fetchGroups();
        setSelectedGroupIds((prev) => [...prev, createdGroup.groupId]);
        setNewGroupName('');
        setShowGroupForm(false);
      }
    } catch (error) {
      console.error('Error adding group:', error);
    }
  };

  const handleUpdateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGroup || !editingGroup.groupName.trim()) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/groups/${editingGroup.groupId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupName: editingGroup.groupName }),
      });

      if (res.ok) {
        await fetchGroups();
        await fetchIdols();
        setEditingGroup(null);
      }
    } catch (error) {
      console.error('Error updating group:', error);
    }
  };

  const handleDeleteGroup = async (groupId: string) => {
    if (!confirm('グループを削除しますか？（所属アイドルは削除されません）')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/groups/${groupId}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchGroups();
        await fetchIdols();
      }
    } catch (error) {
      console.error('Error deleting group:', error);
    }
  };

  const openEditIdolModal = (idol: Idol) => {
    setEditingGroup(null);
    setEditingIdol(idol);
    const existingGroupIds =
      idol.groupMemberships?.map((m) => m.group?.groupId).filter((id): id is string => !!id) || [];
    setSelectedGroupIds(existingGroupIds);
  };

  const calculateAge = (dateString?: string) => {
    if (!dateString) return null;
    const today = new Date();
    const birth = new Date(dateString);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  return (
    <main className="min-h-screen bg-[#0f141d] text-slate-200 p-4 sm:p-6 lg:p-8 font-serif max-w-6xl mx-auto">
      {/* ヘッダー */}
      <header className="mb-8 border-b border-slate-800 pb-6 flex flex-wrap justify-between items-end gap-4">
        <div>
          <span className="text-xs tracking-widest text-amber-200/60 uppercase font-sans">Aion Sanctuary</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1">✦ 推し・グループ管理</h1>
          <p className="text-xs text-slate-400 font-sans mt-1">特別なプロフィールや出生図、所属グループのコレクション</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setShowGroupForm(!showGroupForm);
              setShowIdolForm(false);
            }}
            className="bg-[#161c28] hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer font-sans"
          >
            {showGroupForm ? 'フォームを閉じる' : '☽ 新規グループ追加'}
          </button>
          <button
            onClick={() => {
              setShowIdolForm(!showIdolForm);
              setShowGroupForm(false);
            }}
            className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer font-sans"
          >
            {showIdolForm ? 'フォームを閉じる' : '✦ 新規推し登録'}
          </button>
        </div>
      </header>

      {/* グループ登録フォーム */}
      {showGroupForm && (
        <form onSubmit={handleAddGroup} className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl mb-8 space-y-4">
          <h2 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            ☽ 新規グループの記載
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">グループ名 *</label>
            <input
              type="text"
              required
              placeholder="例: モーニング娘。"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowGroupForm(false)}
              className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200 font-sans"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition font-sans"
            >
              登録する
            </button>
          </div>
        </form>
      )}

      {/* 推し登録フォーム */}
      {showIdolForm && (
        <form onSubmit={handleAddIdol} className="bg-[#161c28] p-6 rounded-2xl border border-slate-800 shadow-xl mb-8 space-y-4">
          <h2 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            ✦ 推しのプロフィール登録
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">名前 *</label>
              <input
                type="text"
                required
                placeholder="例: 安倍なつみ"
                value={newIdolName}
                onChange={(e) => setNewIdolName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">メンバーカラー</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={memberColor}
                  onChange={(e) => setMemberColor(e.target.value)}
                  className="w-10 h-10 border border-slate-700 bg-transparent rounded-lg cursor-pointer"
                />
                <span className="text-xs text-slate-400 font-mono">{memberColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">生年月日</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">出生時刻</label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">出身地</label>
              <input
                type="text"
                placeholder="例: 北海道"
                value={birthplace}
                onChange={(e) => setBirthplace(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">画像 URL</label>
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1 font-sans">SNS アカウント (@xxx)</label>
              <input
                type="text"
                placeholder="例: @idol_official"
                value={snsAccount}
                onChange={(e) => setSnsAccount(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
              />
            </div>
            <div className="sm:col-span-2 border-t border-slate-800 pt-3">
              <label className="block text-xs font-semibold text-slate-400 mb-2 font-sans">所属グループ（複数選択可）</label>
              {groups.length === 0 ? (
                <p className="text-xs text-slate-500 font-sans">※ 登録されているグループがありません。</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {groups.map((group) => {
                    const isSelected = selectedGroupIds.includes(group.groupId);
                    return (
                      <button
                        key={group.groupId}
                        type="button"
                        onClick={() => handleGroupToggle(group.groupId)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-sans transition cursor-pointer border ${
                          isSelected
                            ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                            : 'bg-[#0f141d] text-slate-400 border-slate-700/80'
                        }`}
                      >
                        {isSelected ? '✦ ' : '✧ '}{group.groupName}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowIdolForm(false)}
              className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200 font-sans"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition font-sans"
            >
              登録する
            </button>
          </div>
        </form>
      )}

      {/* --- グループ一覧エリア --- */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>☽</span> 登録グループ一覧
          <span className="text-xs font-normal text-slate-500 font-sans">({groups.length}グループ)</span>
        </h2>
        {groups.length === 0 ? (
          <div className="p-6 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-center text-slate-500 text-xs font-sans">
            まだグループがありません。「☽ 新規グループ追加」から登録してみましょう！
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {groups.map((group) => (
              <div
                key={group.groupId}
                className="bg-[#161c28] border border-slate-800 px-4 py-2.5 rounded-2xl shadow-sm flex items-center gap-3 hover:border-amber-500/30 transition"
              >
                <span className="font-bold text-slate-200 text-sm">☽ {group.groupName}</span>
                <div className="flex items-center gap-1 border-l border-slate-800 pl-2">
                  <button
                    onClick={() => setEditingGroup(group)}
                    className="text-xs text-amber-300 hover:underline px-1.5 py-1 font-sans cursor-pointer"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDeleteGroup(group.groupId)}
                    className="text-xs text-rose-400 hover:underline px-1.5 py-1 font-sans cursor-pointer"
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- 推し・アイドル一覧エリア --- */}
      <section>
        <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>✦</span> 推し・コレクション
          <span className="text-xs font-normal text-slate-500 font-sans">({idols.length}名)</span>
        </h2>

        {isLoading ? (
          <div className="text-center py-12 text-slate-500 font-sans">星々のデータを読み込み中...</div>
        ) : idols.length === 0 ? (
          <div className="text-center py-12 bg-[#161c28]/40 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs font-sans">
            まだ推しが登録されていません。「✦ 新規推し登録」からコレクションを追加しましょう！
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {idols.map((idol) => {
              const age = calculateAge(idol.birthDate);
              const color = idol.memberColor || '#fbbf24';

              return (
                <div
                  key={idol.idolId}
                  className="bg-[#161c28] rounded-2xl border border-slate-800 shadow-lg overflow-hidden flex flex-col justify-between hover:border-amber-500/30 transition relative group"
                >
                  <div className="h-1.5 w-full" style={{ backgroundColor: color }} />
                  <div className="p-5 flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      {idol.imageUrl ? (
                        <img
                          src={idol.imageUrl}
                          alt={idol.idolName}
                          className="w-16 h-16 rounded-full object-cover border-2 border-slate-700/80 shadow-md flex-shrink-0"
                        />
                      ) : (
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center text-slate-900 font-bold text-xl flex-shrink-0 shadow-inner"
                          style={{ backgroundColor: color }}
                        >
                          {idol.idolName.charAt(0)}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-lg text-slate-100 truncate flex items-center gap-1.5">
                          <span>{idol.idolName}</span>
                        </h3>
                        {idol.groupMemberships && idol.groupMemberships.length > 0 ? (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {idol.groupMemberships.map((m, idx) => {
                              const name = m.groupName || m.group?.groupName;
                              return name ? (
                                <span
                                  key={idx}
                                  className="inline-block text-[10px] font-sans px-2 py-0.5 bg-amber-400/10 text-amber-300 border border-amber-400/20 rounded-full"
                                >
                                  ☽ {name}
                                </span>
                              ) : null;
                            })}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 mt-1 font-sans">所属なし</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-800/80 pt-3 text-xs text-slate-300 font-sans">
                      {idol.birthDate && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">☽ 生年月日</span>
                          <span className="font-medium text-slate-200">
                            {idol.birthDate} {idol.birthTime && ` ${idol.birthTime.slice(0, 5)}`} {age !== null && `(${age}歳)`}
                          </span>
                        </div>
                      )}
                      {idol.birthplace && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">📍 出身地</span>
                          <span className="font-medium text-slate-200">{idol.birthplace}</span>
                        </div>
                      )}
                      {idol.snsAccount && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">✦ SNS</span>
                          <a
                            href={`https://x.com/${idol.snsAccount.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-amber-300 hover:underline truncate max-w-[150px]"
                          >
                            {idol.snsAccount.startsWith('@') ? idol.snsAccount : `@${idol.snsAccount}`}
                          </a>
                        </div>
                      )}
                      {idol.memberColor && (
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-500">🎨 担当カラー</span>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full border border-slate-600 shadow-xs" style={{ backgroundColor: color }} />
                            <span className="font-mono text-[11px] text-slate-400">{color}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-[#0f141d]/60 px-5 py-3 border-t border-slate-800 flex justify-end gap-3 font-sans">
                    <button
                      onClick={() => openEditIdolModal(idol)}
                      className="text-xs text-amber-300 hover:underline transition cursor-pointer"
                    >
                      編集
                    </button>
                    <button
                      onClick={() => handleDeleteIdol(idol.idolId)}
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
      </section>

      {/* --- グループ編集モーダル --- */}
      {editingGroup && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#161c28] p-6 rounded-2xl max-w-md w-full border border-slate-800 shadow-2xl">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 mb-4 flex items-center gap-2">
              ☽ グループ情報の編集
            </h3>
            <form onSubmit={handleUpdateGroup} className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">グループ名</label>
                <input
                  type="text"
                  required
                  value={editingGroup.groupName}
                  onChange={(e) => setEditingGroup({ ...editingGroup, groupName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingGroup(null)}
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

      {/* --- 推し編集モーダル --- */}
      {editingIdol && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#161c28] p-6 rounded-2xl max-w-2xl w-full border border-slate-800 shadow-2xl my-8">
            <h3 className="text-base font-bold text-amber-200 border-b border-slate-800 pb-2 mb-4 flex items-center gap-2">
              ✦ 推しのプロフィール編集
            </h3>
            <form onSubmit={handleUpdateIdol} className="space-y-4 font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">名前 *</label>
                  <input
                    type="text"
                    required
                    value={editingIdol.idolName}
                    onChange={(e) => setEditingIdol({ ...editingIdol, idolName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">メンバーカラー</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="color"
                      value={editingIdol.memberColor || '#fbbf24'}
                      onChange={(e) => setEditingIdol({ ...editingIdol, memberColor: e.target.value })}
                      className="w-10 h-10 border border-slate-700 bg-transparent rounded-lg cursor-pointer"
                    />
                    <span className="text-xs text-slate-400 font-mono">{editingIdol.memberColor || '#fbbf24'}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">生年月日</label>
                  <input
                    type="date"
                    value={editingIdol.birthDate || ''}
                    onChange={(e) => setEditingIdol({ ...editingIdol, birthDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">出生時刻</label>
                  <input
                    type="time"
                    value={editingIdol.birthTime ? editingIdol.birthTime.slice(0, 5) : ''}
                    onChange={(e) => setEditingIdol({ ...editingIdol, birthTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">出身地</label>
                  <input
                    type="text"
                    value={editingIdol.birthplace || ''}
                    onChange={(e) => setEditingIdol({ ...editingIdol, birthplace: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">画像 URL</label>
                  <input
                    type="url"
                    value={editingIdol.imageUrl || ''}
                    onChange={(e) => setEditingIdol({ ...editingIdol, imageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">SNS アカウント (@xxx)</label>
                  <input
                    type="text"
                    value={editingIdol.snsAccount || ''}
                    onChange={(e) => setEditingIdol({ ...editingIdol, snsAccount: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0f141d] border border-slate-700/80 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-amber-400/60 transition"
                  />
                </div>
                <div className="sm:col-span-2 border-t border-slate-800 pt-3">
                  <label className="block text-xs font-semibold text-slate-400 mb-2">所属グループ（複数選択可）</label>
                  <div className="flex flex-wrap gap-2">
                    {groups.map((group) => {
                      const isSelected = selectedGroupIds.includes(group.groupId);
                      return (
                        <button
                          key={group.groupId}
                          type="button"
                          onClick={() => handleGroupToggle(group.groupId)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-sans transition cursor-pointer border ${
                            isSelected
                              ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                              : 'bg-[#0f141d] text-slate-400 border-slate-700/80'
                          }`}
                        >
                          {isSelected ? '✦ ' : '✧ '}{group.groupName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingIdol(null)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-semibold px-5 py-2 rounded-xl transition"
                >
                  変更を保存する
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}