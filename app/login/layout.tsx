import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Giriş Yap - ExploreCareers',
  description: 'Hesabınıza giriş yapın',
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-white h-screen w-screen" style={{ margin: 0, padding: 0 }}>
      {children}
    </div>
  );
}
