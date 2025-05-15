import { valibotResolver } from '@hookform/resolvers/valibot';
import { useForm } from 'react-hook-form';
import { string, object, InferOutput, nullish } from 'valibot';

import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import type { IFamily } from '@/types/api';

const FamilyInputSchema = object({
  familyName: string('Family name is required'),
  familyVision: nullish(string()),
  familyMission: nullish(string()),
  familyImage: nullish(string()),
  homeAddress: nullish(string()),
});

type FamilyInputData = InferOutput<typeof FamilyInputSchema>;

export const FamilyProfileForm = ({ family }: { family: IFamily }) => {
  const form = useForm<FamilyInputData>({
    resolver: valibotResolver(FamilyInputSchema),
    defaultValues: {
      familyName: family.familyName,
      familyVision: family.familyVision,
      familyMission: family.familyMission,
      familyImage: family.familyImage,
      homeAddress: family.homeAddress,
    },
  });
  return (
    <Form {...form}>
      <div className="space-y-4">
        <FormField
          control={form.control}
          name="familyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input placeholder="andi erlangga" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </Form>
  );
};
