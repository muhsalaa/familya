import clsx from 'clsx';
import {
  Copy,
  Hash,
  Home,
  ListCheck,
  MapPinned,
  Telescope,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { useShallow } from 'zustand/react/shallow';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/lib/store';

export function FamilyDisplay() {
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
              <h1 className="text-2xl sm:text-3xl font-bold">
                {familyNameDisplay}
              </h1>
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
          <CardTitle>Data Keluarga</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-col gap-6">
            <InfoDisplay
              title="Kepala Keluarga"
              icon={<User />}
              text={familyHeadName}
            />
            <InfoDisplay
              title="Visi"
              icon={<Telescope />}
              text={familyVision}
              emptyText="Belum ada visi ditambahkan"
            />
            <InfoDisplay
              title="Misi"
              icon={<ListCheck />}
              text={familyMission}
              emptyText="Belum ada misi ditambahkan"
            />
            <InfoDisplay
              title="Alamat"
              icon={<Home />}
              text={homeAddress}
              emptyText="Belum ada alamat ditambahkan"
              handleCopy={handleCopy}
            />
            <InfoDisplay
              title="Kode Pos"
              icon={<MapPinned />}
              text={postalCode}
              emptyText="Belum ada kode pos ditambahkan"
              handleCopy={handleCopy}
            />
          </dl>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Nomor Penting</CardTitle>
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
              Belum ada Nomor Penting ditambahkan
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

const InfoDisplay = ({
  text,
  emptyText,
  title,
  handleCopy,
  icon,
}: {
  title: string;
  text?: string;
  emptyText?: string;
  handleCopy?: (data: string, name: string) => void;
  icon?: React.ReactNode;
}) => {
  return (
    <div>
      <dt className="flex items-center text-muted-foreground gap-2 font-medium mb-3 [&>svg]:size-5">
        {icon} {title}{' '}
        {handleCopy && text && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleCopy(text, title)}
          >
            <Copy />
          </Button>
        )}
      </dt>
      <dd
        className={clsx(
          text
            ? 'text-primary whitespace-pre-wrap'
            : 'text-muted-foreground/40 italic',
        )}
      >
        {text || emptyText}
      </dd>
    </div>
  );
};
