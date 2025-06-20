import FamilyaIcon from '@/assets/images/familya-logo.svg?react';

export const Loader = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <FamilyaIcon className="w-24 h-24 mb-4 root-loader" />
      <div className="font-roboto font-medium text-base mb-2">Familya</div>
    </div>
  );
};
