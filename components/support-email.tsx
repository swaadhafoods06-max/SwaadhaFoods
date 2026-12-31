const email = 'swaadhafoods06@gmail.com';

export function SupportEmail() {
  return (
    <a href={`mailto:${email}`} style={{ overflowWrap: 'anywhere', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
      {email}
    </a>
  );
}
