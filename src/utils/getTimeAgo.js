
export const getTimeAgo = (publishedAt) => {
  const uploadTime = new Date(publishedAt);
  const currentTime = new Date();

  const diff = Math.floor(
    (currentTime - uploadTime) / 1000
  );

  const minutes = Math.floor(diff / 60);
  const hours = Math.floor(diff / 3600);
  const days = Math.floor(diff / 86400);
  const months = Math.floor(diff / 2592000);
  const years = Math.floor(diff / 31536000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minutes ago`;
  if (hours < 24) return `${hours} hours ago`;
  if (days < 30) return `${days} days ago`;
  if (months < 12) return `${months} months ago`;

  return `${years} years ago`;
};


export const formatViews = (views) => {
    if (views >= 1000000) {
      return (views / 1000000).toFixed(1) + "M";
    }

    if (views >= 1000) {
      return (views / 1000).toFixed(0) + "K";
    }

    return views;
  };