import Cookies from 'js-cookie';

export const AUTH_BYPASS_ENABLED =
  process.env.NODE_ENV !== 'production' && process.env.NEXT_PUBLIC_BYPASS_AUTH !== 'false';

export const AUTH_BYPASS_USER = {
  userId: 'dev-mentora-user',
  id: 'dev-mentora-user',
  fullName: 'Mentora Player',
  email: 'player@mentora.dev',
  avatar: '/avatar.png',
  role: 'STUDENT',
};

const payload = {
  sub: AUTH_BYPASS_USER.userId,
  email: AUTH_BYPASS_USER.email,
  fullName: AUTH_BYPASS_USER.fullName,
  role: AUTH_BYPASS_USER.role,
  exp: 4102444800,
};

const encode = (value: object) => {
  const json = JSON.stringify(value);
  const base64 =
    typeof btoa === 'function' ? btoa(json) : Buffer.from(json, 'utf-8').toString('base64');

  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const AUTH_BYPASS_TOKEN = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(payload)}.dev`;

export const ensureAuthBypassSession = () => {
  if (!AUTH_BYPASS_ENABLED || typeof window === 'undefined') {
    return null;
  }

  localStorage.setItem('accessToken', AUTH_BYPASS_TOKEN);
  localStorage.setItem('token', AUTH_BYPASS_TOKEN);
  Cookies.set('accessToken', AUTH_BYPASS_TOKEN, { path: '/' });
  Cookies.set('token', AUTH_BYPASS_TOKEN, { path: '/' });

  return {
    token: AUTH_BYPASS_TOKEN,
    user: AUTH_BYPASS_USER,
  };
};
