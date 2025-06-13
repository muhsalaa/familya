import { valibotResolver } from '@hookform/resolvers/valibot';
import { AlertCircleIcon, Plus, Trash } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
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
  array,
} from 'valibot';
import { useShallow } from 'zustand/react/shallow';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  importantNumbers: array(
    object({
      title: pipe(string(), minLength(1, 'Nama harus diisi')),
      value: pipe(
        string(),
        regex(
          /^[^<>&'"]*$/,
          'Nomor tidak boleh mengandung karakter khusus seperti <, >, &, \', atau "',
        ),
        minLength(1, 'Nomor harus diisi'),
      ),
    }),
  ),
});

type FamilyInputData = InferOutput<typeof FamilyInputSchema>;

export const FamilyProfileForm = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [
    familyName,
    familyVision,
    familyMission,
    homeAddress,
    postalCode,
    familyImage,
    activeFamilyId,
    importantNumbers,
  ] = useStore(
    useShallow((state) => [
      state.familyName,
      state.familyVision,
      state.familyMission,
      state.homeAddress,
      state.postalCode,
      state.familyImage,
      state.activeFamilyId,
      state.importantNumbers,
    ]),
  );

  const form = useForm<FamilyInputData>({
    resolver: valibotResolver(FamilyInputSchema),
    defaultValues: {
      familyName,
      familyVision,
      familyMission,
      homeAddress,
      postalCode,
      familyImage,
      importantNumbers,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'importantNumbers',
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

  const handleSubmit = (data: FamilyInputData) => {
    updateFamily({ familyId: activeFamilyId!, family: data });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('family.data-family')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isError && (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertTitle>{t('general.some-error-occurred')}</AlertTitle>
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
            <FormField
              control={form.control}
              name="familyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('family.family-name')}</FormLabel>
                  <FormControl>
                    <Input placeholder="Simala Lonel" {...field} />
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
                  <FormLabel>{t('family.vision')}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t('family.mission-placeholder')}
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
                  <FormLabel>{t('family.mission')}</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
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
                  <FormLabel>{t('family.address')}</FormLabel>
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
                  <FormLabel>{t('family.postal-code')}</FormLabel>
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
                  <FormLabel>{t('family.family-image')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('family.important-numbers')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="flex sm:items-start flex-wrap w-full gap-4"
              >
                <FormField
                  control={form.control}
                  name={`importantNumbers.${index}.title`}
                  render={({ field }) => (
                    <FormItem className="w-full sm:flex-1">
                      <FormLabel>Nama</FormLabel>
                      <FormControl>
                        <Input placeholder="PDAM" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`importantNumbers.${index}.value`}
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Nomor</FormLabel>
                      <FormControl>
                        <Input placeholder="88783985" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="mt-5"
                  onClick={() => remove(index)}
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {fields.length === 0 && (
              <p className="text-sm text-muted-foreground">
                {t('general.no-data')}
              </p>
            )}
            <Button
              variant="outline"
              onClick={() => append({ title: '', value: '' })}
            >
              <Plus className="h-4 w-4" /> {t('family.add-number')}
            </Button>
          </CardContent>
        </Card>
        <Button
          size="lg"
          className="w-full"
          type="submit"
          isLoading={isPending}
          disabled={!form.formState.isDirty}
        >
          {t('general.save')}
        </Button>
      </form>
    </Form>
  );
};
