export const pluralize = (count, word) => {
  return `${count} ${word}${count > 1 ? "s" : ""}`;
};

export const getS3Key = (url) => {
  return decodeURIComponent(url.split(".amazonaws.com/")[1]);
};
