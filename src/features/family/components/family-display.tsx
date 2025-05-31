import clsx from 'clsx';
import {
  Copy,
  Home,
  ListCheck,
  MapPinned,
  Telescope,
  User,
} from 'lucide-react';
import { toast } from 'sonner';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/hooks/use-user';

export function FamilyDisplay() {
  const { userData } = useUser();

  const handleCopy = () => {
    navigator.clipboard.writeText(userData.activeFamilyId!);
    toast.success('ID keluarga berhasil di copy');
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar className="size-24 sm:size-40 rounded-lg">
              <AvatarImage
                src={userData.familyImage}
                alt={userData.familyNameDisplay}
                className="object-cover"
              />
              <AvatarFallback className="rounded-lg">
                {userData.familyName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold">
                {userData.familyNameDisplay}
              </h1>
              <p className="text-muted-foreground sm:text-lg flex items-center gap-1">
                <span>#{userData.activeFamilyId?.slice(-12)}</span>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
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
              title={
                <>
                  <User /> Kepala Keluarga
                </>
              }
              text={userData.familyHeadName}
            />
            <InfoDisplay
              title={
                <>
                  <Telescope /> Visi
                </>
              }
              text={userData.familyVision}
              emptyText="Belum ada visi ditambahkan"
            />
            <InfoDisplay
              title={
                <>
                  <ListCheck /> Misi
                </>
              }
              text={userData.familyMission}
              emptyText="Belum ada misi ditambahkan"
            />
            <InfoDisplay
              title={
                <>
                  <Home /> Alamat
                </>
              }
              text={userData.homeAddress}
              emptyText="Belum ada alamat ditambahkan"
            />
            <InfoDisplay
              title={
                <>
                  <MapPinned /> Kode Pos
                </>
              }
              text={userData.postalCode}
              emptyText="Belum ada kode pos ditambahkan"
            />
          </dl>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Nomor Penting</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-col gap-6">
            <InfoDisplay
              title={
                <>
                  <User /> Nomor PDAM
                </>
              }
              text="9983489304"
            />
            <InfoDisplay
              title={
                <>
                  <User /> Nomor PLN
                </>
              }
              text="9983489304"
            />
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}

const InfoDisplay = ({
  text,
  emptyText,
  title,
}: {
  title: React.ReactNode;
  text?: string;
  emptyText?: string;
}) => {
  return (
    <div>
      <dt className="flex items-center text-muted-foreground gap-2 font-medium mb-3 [&>svg]:size-5">
        {title}
      </dt>
      <dd
        className={clsx(
          text ? 'text-primary' : 'text-muted-foreground/40 italic',
        )}
      >
        {text || emptyText}
      </dd>
    </div>
  );
};
