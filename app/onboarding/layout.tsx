import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hoş Geldiniz - ExploreCareers',
  description: 'Hesap kurulumunu tamamlayın',
};

export default function OnboardingLayout({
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
