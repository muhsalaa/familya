import { valibotResolver } from '@hookform/resolvers/valibot';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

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
import { useCreateFamily } from '@/features/family/api/create-family';
import {
  InitialFamilyInputData,
  generateInitialFamilyInputSchema,
} from '@/features/family/schema/family-schema';

export const FamilyCreate = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const InitialFamilyInputSchema = useMemo(generateInitialFamilyInputSchema, [
    i18n.language,
  ]);

  const form = useForm<InitialFamilyInputData>({
    resolver: valibotResolver(InitialFamilyInputSchema),
    defaultValues: {
      familyHeadName: '',
      familyName: '',
      homeAddress: '',
      postalCode: '',
      familyImage: '',
    },
  });

  const {
    mutate: createFamily,
    isPending,
    error,
    isError,
  } = useCreateFamily({
    onSuccess: () => {
      toast.success(t('family.success-create-family'));
      navigate(paths.app.dashboard.getHref());
    },
  });

  const handleSubmit = (data: InitialFamilyInputData) => {
    createFamily(data);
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
              name="familyHeadName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('family.family-head-name')}</FormLabel>
                  <FormControl>
                    <Input placeholder="Ibrahim Hasan" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="familyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('family.name-form')}</FormLabel>
                  <FormControl>
                    <Input placeholder="To Heaven" {...field} />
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
