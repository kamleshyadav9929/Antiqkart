const SkeletonCard = () => {
  return (
    <div className="flex flex-col bg-white rounded-xl shadow-[var(--shadow-card)] overflow-hidden animate-pulse">
      <div className="w-full aspect-square bg-[#EDF1EA]" />
      <div className="p-[18px] space-y-3">
        <div className="h-4 bg-[#EDF1EA] rounded-full w-1/3" />
        <div className="h-4 bg-[#EDF1EA] rounded-full w-4/5" />
        <div className="h-5 bg-[#EDF1EA] rounded-full w-1/2" />
        <div className="pt-1">
          <div className="h-12 w-full bg-[#EDF1EA] rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
