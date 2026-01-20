const users = [
  {
    id: 'admin-1',
    name: 'Seu Barriga',
    email: 'admin@loja.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'user-1',
    name: 'Cliente',
    email: 'cliente@exemplo.com',
    password: 'cliente123',
    role: 'user',
  },
];

const loginEvents = [];

const normalizeEmail = (email) => (email || '').trim().toLowerCase();

const findUserByEmail = (email) => {
  const normalizedEmail = normalizeEmail(email);
  return users.find((user) => normalizeEmail(user.email) === normalizedEmail) || null;
};

const addUser = ({ name, email, password, role }) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || !password || !name) {
    return { ok: false, error: 'missing-fields' };
  }

  if (findUserByEmail(normalizedEmail)) {
    return { ok: false, error: 'email-taken' };
  }

  const newUser = {
    id: `user-${users.length + 1}`,
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: role || 'user',
  };

  users.push(newUser);
  return { ok: true, user: newUser };
};

const authenticate = ({ email, password, role }) => {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    loginEvents.push({
      email: normalizeEmail(email),
      role,
      ok: false,
      timestamp: Date.now(),
    });
    return null;
  }

  if (role && user.role !== role) {
    loginEvents.push({
      email: normalizeEmail(email),
      role,
      ok: false,
      timestamp: Date.now(),
    });
    return null;
  }

  loginEvents.push({
    email: normalizeEmail(email),
    role: user.role,
    ok: true,
    timestamp: Date.now(),
  });

  return user;
};

const getLoginEvents = () => loginEvents.slice();

export { addUser, authenticate, findUserByEmail, getLoginEvents };
