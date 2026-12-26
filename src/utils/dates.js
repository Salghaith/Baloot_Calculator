const pad = (number) => String(number).padStart(2, "0");

/** Formats a timestamp like "26/12/2026 - 9:05 م". */
export const formatDateTime = (timestamp) => {
  const date = new Date(timestamp);
  const day = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  const hours = date.getHours() % 12 || 12;
  const period = date.getHours() < 12 ? "ص" : "م";

  return `${day} - ${hours}:${pad(date.getMinutes())} ${period}`;
};
