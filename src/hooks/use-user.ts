import { useGetUser } from '@/api/user';

export const useUser = () => {
  const { data, ...restResponse } = useGetUser();

  const defaultFamilyName = data?.name.split(' ').slice(-1)[0];
  const familyName = data?.family?.familyName || defaultFamilyName;
  const familyNameDisplay = 'Keluarga ' + familyName;
  const roleInFamily = data?.familyMembers?.find(
    (member) => member.familyId === data?.activeFamilyId,
  )?.role;
  const isFamilyHead = roleInFamily === 'FATHER';

  const userData = {
    name: data?.name,
    email: data?.email,
    avatar: data?.image,
    familyName,
    familyNameDisplay,
    familyImage: data?.family?.familyImage,
    familyMembers: data?.familyMembers,
    familyVision: data?.family?.familyVision,
    familyMission: data?.family?.familyMission,
    familyHeadName: data?.family?.head.name,
    homeAddress: data?.family?.homeAddress,
    postalCode: data?.family?.postalCode,
    activeFamilyId: data?.activeFamilyId,
    family: data?.family,
    isFamilyHead,
    roleInFamily,
  };

  return {
    ...restResponse,
    userData,
    isLoading: restResponse.isLoading || restResponse.isRefetching,
  };
};

// {
//   "id": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//   "name": "Hehe Mantaop",
//   "email": "muhsalaa@gmail.com",
//   "emailVerified": true,
//   "image": null,
//   "password": null,
//   "activeFamilyId": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//   "createdAt": "2025-05-01T09:57:11.978Z",
//   "updatedAt": "2025-05-01T09:57:11.978Z",
//   "family": {
//     "id": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//     "familyHeadId": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//     "familyName": "Mantaop",
//     "familyVision": null,
//     "familyMission": null,
//     "familyImage": null,
//     "homeAddress": null,
//     "createdAt": "2025-05-01T09:57:12.617Z",
//     "updatedAt": "2025-05-01T09:57:12.617Z"
//   },
//   "familyMembers": [
//     {
//       "id": "e236801a-bade-4d68-aaf6-24a9a5bb3a8d",
//       "familyId": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//       "userId": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//       "role": "FATHER",
//       "invitationStatus": "ACCEPTED",
//       "invitationEmail": null,
//       "invitationExpiry": "2025-05-01T09:57:12.610Z",
//       "createdAt": "2025-05-01T09:57:12.779Z",
//       "updatedAt": "2025-05-01T09:57:12.779Z",
//       "family": {
//         "familyName": "Mantaop",
//         "familyImage": null
//       }
//     }
//   ]
// }
