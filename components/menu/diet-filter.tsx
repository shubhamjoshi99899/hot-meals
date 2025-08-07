'use client';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Leaf } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export function DietFilter() {
  const { showVegOnly, setShowVegOnly } = useAppStore();

  return (
    <div className="flex items-center space-x-2">
      <Switch
        id="veg-only"
        checked={showVegOnly}
        onCheckedChange={setShowVegOnly}
      />
      <Label htmlFor="veg-only" className="flex items-center gap-1 text-sm font-medium">
        <Leaf className="w-4 h-4 text-green-600" />
        Veg Only
      </Label>
    </div>
  );
}