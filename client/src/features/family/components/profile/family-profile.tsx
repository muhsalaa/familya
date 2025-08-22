import {
  Copy,
  Hash,
  Home,
  ListCheck,
  MapPinned,
  Telescope,
  User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { useShallow } from 'zustand/react/shallow';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/lib/store';

import { InfoDisplay } from './info-display';

export function FamilyProfile() {
  const [
    familyImage,
    familyNameDisplay,
    activeFamilyId,
    familyHeadName,
    familyVision,
    familyMission,
    homeAddress,
    postalCode,
    familyName,
    importantNumbers,
  ] = useStore(
    useShallow((state) => [
      state.familyImage,
      state.familyNameDisplay,
      state.activeFamilyId,
      state.familyHeadName,
      state.familyVision,
      state.familyMission,
      state.homeAddress,
      state.postalCode,
      state.familyName,
      state.importantNumbers,
    ]),
  );

  const { t } = useTranslation();

  const handleCopy = (data: string, name: string) => {
    navigator.clipboard.writeText(data);
    toast.success(`${name} berhasil di copy`);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar className="size-24 sm:size-40 rounded-lg border">
              <AvatarImage
                src={familyImage}
                alt={familyNameDisplay}
                className="object-cover"
              />
              <AvatarFallback className="rounded-lg">
                {familyName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-2">
              <div className="text-2xl sm:text-3xl font-roboto font-medium">
                {t('family.family-name', { familyName: familyNameDisplay })}
              </div>
              <p className="text-muted-foreground sm:text-lg flex items-center gap-1">
                <span>#{activeFamilyId?.slice(-12)}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopy(activeFamilyId!, 'ID Keluarga')}
                >
                  <Copy />
                </Button>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t('family.data-family')}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-col gap-6">
            <InfoDisplay
              title={t('family.head-name')}
              icon={<User />}
              text={familyHeadName}
            />
            <InfoDisplay
              title={t('family.vision')}
              icon={<Telescope />}
              text={familyVision}
              emptyText={t('general.no-data')}
            />
            <InfoDisplay
              title={t('family.mission')}
              icon={<ListCheck />}
              text={familyMission}
              emptyText={t('general.no-data')}
              asHtml
            />
            <InfoDisplay
              title={t('family.address')}
              icon={<Home />}
              text={homeAddress}
              emptyText={t('general.no-data')}
              handleCopy={handleCopy}
            />
            <InfoDisplay
              title={t('family.postal-code')}
              icon={<MapPinned />}
              text={postalCode}
              emptyText={t('general.no-data')}
              handleCopy={handleCopy}
            />
          </dl>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t('family.important-numbers')}</CardTitle>
        </CardHeader>
        <CardContent>
          {importantNumbers.length > 0 ? (
            <dl className="flex flex-col gap-6">
              {importantNumbers.map((number, index) => (
                <InfoDisplay
                  key={index}
                  title={number.title}
                  icon={<Hash />}
                  text={number.value}
                  handleCopy={(data, name) => handleCopy(data, name)}
                />
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground/40 italic">
              {t('general.no-data')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
