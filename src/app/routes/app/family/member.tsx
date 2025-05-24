import { useState } from 'react';

import { AppLayout } from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MemberRoute() {
  const [count, setCount] = useState(0);

  return (
    <AppLayout title="Anggota">
      <div className="container mx-auto p-4">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Counter Example</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-center">{count}</div>
            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setCount((c) => c - 1)}
              >
                Decrease
              </Button>
              <Button
                variant="default"
                size="lg"
                onClick={() => setCount((c) => c + 1)}
              >
                Increase
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
