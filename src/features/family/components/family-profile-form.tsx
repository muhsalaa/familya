import { valibotResolver } from '@hookform/resolvers/valibot';
import { AlertCircleIcon } from 'lucide-react';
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
import { useShallow } from 'zustand/react/shallow';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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
import { useStore } from '@/lib/store';

const FamilyInputSchema = object({
  familyName: pipe(string(), minLength(1, 'Nama keluarga harus diisi')),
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

  const [
    familyName,
    familyVision,
    familyMission,
    homeAddress,
    postalCode,
    familyImage,
    activeFamilyId,
  ] = useStore(
    useShallow((state) => [
      state.familyName,
      state.familyVision,
      state.familyMission,
      state.homeAddress,
      state.postalCode,
      state.familyImage,
      state.activeFamilyId,
    ]),
  );

  const form = useForm<FamilyInputData>({
    resolver: valibotResolver(FamilyInputSchema),
    defaultValues: {
      familyName: familyName,
      familyVision: familyVision,
      familyMission: familyMission,
      homeAddress: homeAddress,
      postalCode: postalCode,
      familyImage: familyImage,
    },
  });

  const {
    mutate: updateFamily,
    isPending,
    error,
    isError,
  } = useUpdateFamily({
    onSuccess: () => {
      toast.success('Data keluarga berhasil diperbarui');
      navigate(paths.app.family.profile.root.getHref());
    },
  });

  console.log({ error });

  const handleSubmit = (data: FamilyInputData) => {
    updateFamily({ familyId: activeFamilyId!, family: data });
  };

  return (
    <Card>
      <CardContent>
        {isError && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircleIcon />
            <AlertTitle>Terjadi Kesalahan.</AlertTitle>
            <AlertDescription>
              <p>{error.message}.</p>
              <ul className="list-inside list-disc text-sm">
                {error?.details?.map((error) => (
                  <li key={error.field}>{error.error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}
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
