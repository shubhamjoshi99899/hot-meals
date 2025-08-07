'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export function AppInitializer({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Skip initialization for specific routes
    const skipRoutes = ['/splash', '/onboarding', '/branch-selection', '/auth'];
    if (skipRoutes.includes(pathname)) {
      return;
    }

    // Check if this is the first visit
    const hasVisited = localStorage.getItem('has-visited');
    const onboardingCompleted = localStorage.getItem('onboarding-completed');

    if (!hasVisited) {
      localStorage.setItem('has-visited', 'true');
      router.push('/splash');
      return;
    }

    // If onboarding not completed, redirect to onboarding
    if (!onboardingCompleted && pathname === '/') {
      router.push('/onboarding');
      return;
    }

    // If no branch selected and trying to access main app, redirect to branch selection
    const selectedBranch = localStorage.getItem('foodie-express-store');
    if (selectedBranch) {
      const store = JSON.parse(selectedBranch);
      if (!store.state?.selectedBranch && pathname === '/') {
        router.push('/branch-selection');
        return;
      }
    } else if (pathname === '/') {
      router.push('/branch-selection');
      return;
    }
  }, [router, pathname]);

  return <>{children}</>;
}