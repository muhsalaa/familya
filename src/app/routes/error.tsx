import { useLocation } from 'react-router';

export default function ErrorRoute() {
  const { search } = useLocation();
  const urlParams = new URLSearchParams(search);
  const code = urlParams.get('code');

  return <div>Error {code}</div>;
}
