import { getInitials, getShortName } from '@/config/helpers/name';

test.each([
  ['Carlos Andrés Rodríguez', 'Carlos Rodríguez', 'CR'],
  ['  María   Torres ', 'María Torres', 'MT'],
  ['Laura', 'Laura', 'L'],
])('%p se muestra como %p y %p', (name, shortName, initials) => {
  expect(getShortName(name)).toBe(shortName);
  expect(getInitials(name)).toBe(initials);
});
