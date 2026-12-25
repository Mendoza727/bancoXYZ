// "Carlos Andrés Rodríguez" → "Carlos Rodríguez"
export function getShortName(name: string): string {
  const words = name.trim().split(/\s+/);
  return words.length > 1 ? `${words[0]} ${words[words.length - 1]}` : words[0];
}

// "Carlos Andrés Rodríguez" → "CR"
export function getInitials(name: string): string {
  return getShortName(name).split(' ').map((word) => word.charAt(0).toUpperCase()).join('');
}