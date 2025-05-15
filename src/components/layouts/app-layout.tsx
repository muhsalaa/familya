type AppLayoutProps = {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export const AppLayout = ({ children, title, action }: AppLayoutProps) => {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between gap-4 w-full mb-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {action}
      </div>
      {children}
    </div>
  );
};
