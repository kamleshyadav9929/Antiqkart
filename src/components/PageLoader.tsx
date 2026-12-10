const PageLoader = () => (
  <div className="min-h-screen bg-[#F6F7F2] px-3 sm:px-5 lg:px-6 pt-6 pb-12">
    <div className="w-full space-y-8 animate-pulse">
      <div className="h-16 bg-white rounded-2xl shadow-[var(--shadow-dock)]" />
      <div className="h-72 bg-[#EDF1EA] rounded-2xl" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-4 shadow-[var(--shadow-card)] space-y-3"
          >
            <div className="aspect-square bg-[#EDF1EA] rounded-lg" />
            <div className="h-4 bg-[#EDF1EA] rounded-full w-3/4" />
            <div className="h-4 bg-[#EDF1EA] rounded-full w-1/2" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PageLoader;
