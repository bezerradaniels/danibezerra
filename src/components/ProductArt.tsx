export type Product =
  | 'sneaker'
  | 'headphones'
  | 'bag'
  | 'perfume'
  | 'mug'
  | 'watch'
  | 'cap'
  | 'tee';

// Ilustrações próprias em cores chapadas, centradas na origem, em cerca de 64 x 56.
export function ProductArt({ name }: { name: Product }) {
  if (name === 'sneaker') {
    return (
      <>
        <path fill="#ff6b4a" d="M-30 8V-10q0-5 5-4l9 3q5 9 14 7l20 12q13 2 13 9v2H-30z" />
        <path fill="#c9432a" d="M-30-6q10 2 14 12l-14 4zM14 12q14 0 17 7H8z" />
        <path fill="#fff" d="M-32 14h63q2 10-9 10h-49q-6 0-5-10z" />
        <path fill="#1b2030" d="M-31 21h61q-3 4-9 4h-47q-4 0-5-4z" />
        <path stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" d="m-7-1-5 7M2 3l-5 7M11 8l-5 7" />
      </>
    );
  }
  if (name === 'headphones') {
    return (
      <>
        <path fill="none" stroke="#2438b8" strokeWidth="7" strokeLinecap="round" d="M-23 8v-7a23 25 0 0 1 46 0v7" />
        <rect fill="#3d5afe" x="-31" y="0" width="17" height="27" rx="8" />
        <rect fill="#3d5afe" x="14" y="0" width="17" height="27" rx="8" />
        <rect fill="#1b2030" x="-18" y="4" width="7" height="19" rx="3.5" />
        <rect fill="#1b2030" x="11" y="4" width="7" height="19" rx="3.5" />
        <rect fill="#8c9bff" x="-27" y="5" width="4" height="10" rx="2" />
      </>
    );
  }
  if (name === 'bag') {
    return (
      <>
        <path fill="none" stroke="#35691c" strokeWidth="5" strokeLinecap="round" d="M-13-6v-7a13 13 0 0 1 26 0v7" />
        <path fill="#5aa832" d="M-24-9h48l5 32q1 4-4 4h-50q-5 0-4-4z" />
        <path fill="#43851f" d="M-24-9h48l2 13q-26 9-52 0z" />
        <rect fill="#ffc94d" x="-5" y="3" width="10" height="9" rx="2.5" />
      </>
    );
  }
  if (name === 'mug') {
    return (
      <>
        <path fill="none" stroke="#c98a12" strokeWidth="6" d="M16-8h5a9 9 0 0 1 0 20h-6" />
        <path fill="#ffc94d" d="M-24-18h41v32q0 10-10 10h-21q-10 0-10-10z" />
        <path fill="#e5a92a" d="M-24-18h41v7h-41z" />
        <circle fill="#fff" cx="-4" cy="5" r="7" />
      </>
    );
  }
  if (name === 'watch') {
    return (
      <>
        <path fill="#1b2030" d="M-10-29h20l3 14h-26zM-13 15h26l-3 14h-20z" />
        <circle fill="#2a9d8f" r="19" />
        <circle fill="#fff" r="13.5" />
        <path stroke="#1b2030" strokeWidth="2.5" strokeLinecap="round" fill="none" d="M0-8v8l6 4" />
        <rect fill="#1d6f65" x="18" y="-3" width="5" height="6" rx="1.5" />
      </>
    );
  }
  if (name === 'cap') {
    return (
      <>
        <path fill="#7a4ff0" d="M-24 10q-2-31 22-31t23 31z" />
        <path fill="#5a33c4" d="M-3-21q-9 12-8 31h-13q-2-29 21-31z" />
        <path fill="#1b2030" d="M-4 9q28-4 36 8 1 4-4 4-16-6-32-5z" />
        <circle fill="#ffc94d" cx="-2" cy="-22" r="3" />
      </>
    );
  }
  if (name === 'tee') {
    return (
      <>
        <path fill="#1f9ad6" d="M-12-25 -30-15l6 14 8-4v31h32V-5l8 4 6-14-18-10q-12 9-24 0z" />
        <path fill="#1576a8" d="M-12-25q12 9 24 0l3 2q-15 13-30 0z" />
        <path fill="#fff" d="M-16 5h32v6h-32z" />
      </>
    );
  }
  return (
    <>
      <rect fill="#1b2030" x="-9" y="-27" width="18" height="12" rx="3" />
      <rect fill="#ffc94d" x="-6" y="-16" width="12" height="7" />
      <rect fill="#e0457f" x="-21" y="-10" width="42" height="37" rx="11" />
      <rect fill="#fff" x="-12" y="2" width="24" height="14" rx="3" />
      <path stroke="#e0457f" strokeWidth="2" strokeLinecap="round" d="M-6 7H6M-4 11h8" />
      <rect fill="#f584ae" x="-16" y="-5" width="4" height="25" rx="2" />
    </>
  );
}
