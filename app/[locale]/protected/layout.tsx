export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex-1 flex flex-col gap-20 max-w-5xl p-5 w-full">
        {children}
      </div>
    </div>
  );
}
