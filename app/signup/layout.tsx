import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kayıt Ol - ExploreCareers',
  description: 'Yeni hesap oluşturun',
};

export default function SignupLayout({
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
