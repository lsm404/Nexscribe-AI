import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 w-full flex flex-col items-center justify-center p-4">
        {children}
      </div>
      <Footer />
    </main>
  );
}

