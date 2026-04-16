export const optimizeImage = (url: string, width: number, quality = 'auto') => {
  if (!url || !url.includes('/upload/')) return url;
  return url.replace('/upload/', `/upload/w_${width},q_${quality},f_auto/`);
};
