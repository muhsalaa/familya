import { Link, Outlet } from 'react-router';

import { paths } from '@/config/paths';

const FamilyRoot = () => {
  return (
    <div>
      <Link to={paths.app.family.profile.getHref()}>Profile</Link>
      <Link to={paths.app.family.member.getHref()}>Member</Link>
      <Outlet />
    </div>
  );
};

export default FamilyRoot;
