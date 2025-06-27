import { valibotResolver } from '@hookform/resolvers/valibot';
import { Plus, Trash } from 'lucide-react';
import React, { Suspense, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { useShallow } from 'zustand/react/shallow';

import { ErrorDisplay } from '@/components/common/error-display';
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
import { useUpdateFamily } from '@/features/family/api/update-family';
import {
  FamilyInputData,
  generateFamilyInputSchema,
} from '@/features/family/schema/family-schema';
import { useStore } from '@/lib/store';

const RichText = React.lazy(() => import('@/components/ui/rich-text'));

export const FamilyProfileEdit = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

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

  const FamilyInputSchema = useMemo(generateFamilyInputSchema, [i18n.language]);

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
      toast.success(t('family.success-edit-family'));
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
            {isError && <ErrorDisplay isError={isError} error={error} />}
            <FormField
              control={form.control}
              name="familyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('family.name-form')}</FormLabel>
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
                    <Suspense
                      fallback={
                        <div className="h-72 w-full bg-loading rounded-md animate-pulse" />
                      }
                    >
                      <RichText
                        content={field.value}
                        onChange={field.onChange}
                      />
                    </Suspense>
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
                      <FormLabel>{t('general.name')}</FormLabel>
                      <FormControl>
                        <Input placeholder="NPWP" {...field} />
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
                      <FormLabel>{t('family.important-numbers')}</FormLabel>
                      <FormControl>
                        <Input placeholder="12.345.678.9-636.000" {...field} />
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
            {fields.length < 12 && (
              <Button
                variant="outline"
                onClick={() => append({ title: '', value: '' })}
              >
                <Plus className="h-4 w-4" /> {t('family.add-number')}
              </Button>
            )}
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
