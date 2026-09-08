import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // FullCalendar 用のトランスパイル設定（元々の設定）
  transpilePackages: [
    '@fullcalendar/common',
    '@fullcalendar/core',
    '@fullcalendar/daygrid',
    '@fullcalendar/interaction',
    '@fullcalendar/react',
    '@fullcalendar/timegrid',
  ],

  // バックエンド (Spring Boot) へのプロキシ設定（今回追加した設定）
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://192.168.150.157:8080/api/:path*',
      },
    ];
  },
};

export default nextConfig;