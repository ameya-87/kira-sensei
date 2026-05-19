export function Background() {
  return (
    <>
      <div className="noise-overlay" aria-hidden />
      <div
        className="orb w-[600px] h-[600px] bg-red-600 -top-48 -right-48 opacity-30"
        aria-hidden
      />
      <div
        className="orb w-[500px] h-[500px] bg-rose-400 -bottom-36 -left-36 opacity-25"
        aria-hidden
      />
      <div
        className="orb w-[400px] h-[400px] bg-amber-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15"
        aria-hidden
      />
      
      {/* Traditional Japanese watermarks */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0 opacity-[0.02] font-display" aria-hidden>
        <span className="absolute text-[24rem] -top-20 left-10">日本語</span>
        <span className="absolute text-[30rem] -bottom-40 right-10">きら</span>
        <span className="absolute text-[16rem] top-1/3 right-1/4">桜</span>
        <span className="absolute text-[20rem] bottom-1/3 left-1/4">雅</span>
      </div>
    </>
  );
}
