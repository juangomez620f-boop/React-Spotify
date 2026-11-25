const YouTubePlayer = ({ url }) => {
  if (!url) return null;

  // Expresión regular para extraer el ID del video de YouTube
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  const videoId = (match && match[2].length === 11) ? match[2] : null;

  if (!videoId) {
    return (
      <div className="p-4 bg-red-900/50 text-red-200 rounded-lg text-sm">
        El enlace de YouTube no es válido. Asegúrate de usar un formato como: https://www.youtube.com/watch?v=XXXXXX
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg border border-spotify-hover">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=0`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YouTubePlayer;
