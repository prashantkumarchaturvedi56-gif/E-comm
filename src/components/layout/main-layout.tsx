import { Header } from './header';
import { Footer } from './footer';
import { Chatbot } from '@/components/common/chatbot';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}
