import { valibotResolver } from '@hookform/resolvers/valibot';
import { format } from 'date-fns';
import { enUS, id } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

import { ErrorDisplay } from '@/components/common/error-display';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { paths } from '@/config/paths';
import { useCreateFamilyMember } from '@/features/family/api/create-family-member';
import {
  FamilyMemberInputData,
  generateFamilyMemberInputSchema,
} from '@/features/family/schema/family-member-schema';
import { UserRole } from '@/types/api';

export const FamilyMemberAdd = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const FamilyMemberInputSchema = useMemo(generateFamilyMemberInputSchema, [
    i18n.language,
  ]);

  const form = useForm<FamilyMemberInputData>({
    resolver: valibotResolver(FamilyMemberInputSchema),
    defaultValues: {
      name: '',
      dateOfBirth: undefined,
      phoneNumber: '',
      email: '',
      role: UserRole.CHILDREN,
      image: '',
    },
  });

  const {
    mutateAsync: createFamilyMember,
    isPending,
    error,
    isError,
  } = useCreateFamilyMember({
    onSuccess: () => {
      toast.success(t('family.success-add-family-member'));
      navigate(paths.app.family.member.root.getHref());
    },
  });

  const handleSubmit = (data: FamilyMemberInputData) => {
    createFamilyMember({
      ...data,
      dateOfBirth: data.dateOfBirth?.toISOString() || '',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('family.member-data')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isError && <ErrorDisplay isError={isError} error={error} />}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('fields.name')}</FormLabel>
                  <FormControl>
                    <Input placeholder="Luqman Azhar" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('fields.email')}</FormLabel>
                  <FormControl>
                    <Input placeholder="familya@familya.id" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('fields.phoneNumber')}</FormLabel>
                  <FormControl>
                    <Input placeholder="628123456789" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('fields.dateOfBirth')}</FormLabel>
                  <FormControl>
                    <Popover
                      open={isPopoverOpen}
                      onOpenChange={setIsPopoverOpen}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          aria-invalid={!!form.formState.errors.dateOfBirth}
                          data-empty={!field.value}
                          className="data-[empty=true]:text-muted-foreground sm:w-[320px] w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon />
                          {field.value ? (
                            format(
                              field.value,
                              i18n.language === 'id'
                                ? 'd MMMM yyyy'
                                : 'MMMM d, yyyy',
                              {
                                locale: i18n.language === 'id' ? id : enUS,
                              },
                            )
                          ) : (
                            <span>{t('family.date-placeholder')}</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          locale={i18n.language === 'id' ? id : enUS}
                          onSelect={(date) => {
                            field.onChange(date);
                            setIsPopoverOpen(false);
                          }}
                          disabled={(date) =>
                            date > new Date() || date < new Date('1940-01-01')
                          }
                        />
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('fields.role')}</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="w-full sm:w-[320px]">
                        <SelectValue {...field} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={UserRole.MOTHER}>
                          {t('general.role.MOTHER')}
                        </SelectItem>
                        <SelectItem value={UserRole.CHILDREN}>
                          {t('general.role.CHILDREN')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('fields.image')}</FormLabel>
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
          disabled={isPending}
        >
          {t('general.save')}
        </Button>
      </form>
    </Form>
  );
};
