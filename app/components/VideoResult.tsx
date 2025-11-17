'use client'

interface VideoResultProps {
  videoUrl: string
  loading: boolean
  error: string
}

export default function VideoResult({ videoUrl, loading, error }: VideoResultProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-3xl">
            🎬
          </div>
        </div>
        <p className="text-white text-lg">Generating your video...</p>
        <p className="text-gray-300 text-sm">This may take 1-2 minutes</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="text-6xl">⚠️</div>
        <p className="text-red-400 text-lg font-semibold">Error</p>
        <p className="text-gray-300 text-center px-4">{error}</p>
      </div>
    )
  }

  if (!videoUrl) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="text-6xl">🎥</div>
        <p className="text-gray-300 text-lg">Your video will appear here</p>
        <p className="text-gray-400 text-sm">Upload an image and click generate to start</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <video
        src={videoUrl}
        controls
        autoPlay
        loop
        className="w-full rounded-lg shadow-lg"
      />
      <a
        href={videoUrl}
        download="generated-video.mp4"
        className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all"
      >
        ⬇️ Download Video
      </a>
    </div>
  )
}
