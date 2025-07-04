export const AppLoader = () => {
  return (
    <div className="p-4 max-w-[1280px]">
      <div className="bg-loading w-full h-8 rounded animate-pulse mb-4"></div>
      <div className="bg-loading w-full h-[10vh] rounded animate-pulse mb-6"></div>
      <div className="bg-loading w-full h-[20vh] rounded animate-pulse"></div>
    </div>
  );
};

export const AppContentLoader = () => {
  return (
    <div className="max-w-[1280px]">
      <div className="bg-loading w-full h-[10vh] rounded animate-pulse mb-6"></div>
      <div className="bg-loading w-full h-[20vh] rounded animate-pulse"></div>
    </div>
  );
};
