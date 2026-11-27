export const validateUrl = (url) => {
  if (typeof url !== "string") return false;
  try {
    return ["http:", "https:"].includes(new URL(url).protocol);
  } catch (err) {
    return false;
  }
};
