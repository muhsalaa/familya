import { valibotResolver } from '@hookform/resolvers/valibot';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  string,
  object,
  InferOutput,
  pipe,
  minLength,
  length,
  regex,
  union,
  literal,
} from 'valibot';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { paths } from '@/config/paths';
import { useUpdateFamily } from '@/features/family/api';
import { useUser } from '@/hooks/use-user';

const FamilyInputSchema = object({
  familyName: pipe(string(), minLength(3, 'Nama keluarga minimal 3 karakter')),
  familyVision: string(),
  familyMission: string(),
  homeAddress: string(),
  postalCode: union([
    pipe(
      string(),
      length(5, 'Kode pos harus 5 karakter'),
      regex(/^\d+$/, 'Kode pos harus berupa angka'),
    ),
    literal(''),
  ]),
  familyImage: string(),
});

type FamilyInputData = InferOutput<typeof FamilyInputSchema>;

export const FamilyProfileForm = () => {
  const navigate = useNavigate();
  const { userData } = useUser();
  const form = useForm<FamilyInputData>({
    resolver: valibotResolver(FamilyInputSchema),
    defaultValues: {
      familyName: userData?.family?.familyName || '',
      familyVision: userData?.family?.familyVision || '',
      familyMission: userData?.family?.familyMission || '',
      homeAddress: userData?.family?.homeAddress || '',
      postalCode: userData?.family?.postalCode || '',
      familyImage: userData?.family?.familyImage || '',
    },
  });

  const { mutate: updateFamily, isPending } = useUpdateFamily({
    onSuccess: () => {
      toast.success('Data keluarga berhasil diperbarui');
      navigate(paths.app.family.profile.root.getHref());
    },
  });

  const handleSubmit = (data: FamilyInputData) => {
    updateFamily({ familyId: userData.activeFamilyId!, family: data });
  };

  return (
    <Card>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <FormField
              control={form.control}
              name="familyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama</FormLabel>
                  <FormControl>
                    <Input placeholder="Simalalonel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="familyVision"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visi</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Menjadi keluarga yang membawa manfaat untuk umat"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="familyMission"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Misi</FormLabel>
                  <FormControl>
                    <Textarea placeholder="ganti pke rich text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="homeAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Jl Kebangkitan Bangsa No.17"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="postalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kode Pos</FormLabel>
                  <FormControl>
                    <Input placeholder="12349" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="familyImage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Foto Keluarga</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="url foto keluarga ganti pake file input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              size="lg"
              className="ml-auto"
              type="submit"
              isLoading={isPending}
            >
              Simpan
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
