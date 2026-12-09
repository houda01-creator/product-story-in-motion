export function createContactEmail(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Contact ORTO — ${name.trim()}`);
  const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}\n${email.trim()}`);
  return `mailto:bonjour@orto-posture.fr?subject=${subject}&body=${body}`;
}
