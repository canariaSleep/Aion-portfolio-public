'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'ダッシュボード', icon: '✦' },
    { href: '/calendar', label: 'カレンダー', icon: '☽' },
    { href: '/goals', label: '目標管理', icon: '🎯' },
    { href: '/projects', label: 'プロジェクト', icon: '📁' },
    { href: '/tasks', label: 'タスク管理', icon: '✧' },
    { href: '/Idols', label: '推し一覧', icon: '✦' },
    { href: '/activities', label: '推し活記録', icon: '☽' },
  ];

  return (
    <header className="bg-[#0f141d]/90 backdrop-blur-md border-b border-slate-800/90 sticky top-0 z-40 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* ロゴ */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl sm:text-2xl tracking-widest font-serif text-amber-200 group-hover:text-amber-100 transition duration-300">
            ✦ Aion ☽
          </span>
        </Link>

        {/* ナビゲーション */}
        <nav className="flex items-center gap-1.5 overflow-x-auto py-1 custom-scrollbar">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname?.toLowerCase().startsWith(item.href.toLowerCase()));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-1.5 font-serif ${
                  isActive
                    ? 'bg-amber-400/10 text-amber-300 font-bold border border-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.15)]'
                    : 'text-slate-400 hover:text-amber-200/90 hover:bg-slate-800/50'
                }`}
              >
                <span className="text-[10px] text-amber-300/70">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}