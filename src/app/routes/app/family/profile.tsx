import React from 'react';

export default function ProfileRoute() {
  const [num, setnum] = React.useState(0);
  console.log('asdfasdfasdf');

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      <p>Welcome to the profile!</p>
      <button onClick={() => setnum(num + 1)}>Click me</button>
      <p>Number: {num}</p>
    </div>
  );
}
