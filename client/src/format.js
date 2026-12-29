export function localTime(unix, offset) {
  return new Date((unix + offset) * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}
