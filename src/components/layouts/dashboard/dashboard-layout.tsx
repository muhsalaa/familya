/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';

import { useGetUser } from '@/api/user';
import { Header } from '@/components/layouts/dashboard/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { useStore } from '@/lib/store';

import { AppSidebar } from './app-sidebar';

export function DashboardLayout({ children }: React.PropsWithChildren) {
  const { isSuccess, isLoading, isRefetching, data } = useGetUser();
  const setUserData = useStore((state) => state.setUserData);
  const setIsLoadingUser = useStore((state) => state.setIsLoadingUser);

  useEffect(() => {
    const isPending = isRefetching || isLoading;
    if (isSuccess && data && !isPending) {
      setUserData(data);
      setIsLoadingUser(false);
    }

    if (isPending) {
      setIsLoadingUser(true);
    }
  }, [isSuccess, data, isRefetching, isLoading]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
