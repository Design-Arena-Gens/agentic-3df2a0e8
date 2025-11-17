'use client'

import { useState } from 'react'
import ImageUploader from './components/ImageUploader'
import ModelSelector from './components/ModelSelector'
import PromptInput from './components/PromptInput'
import VideoResult from './components/VideoResult'

const models = [
  {
    id: 'stable-video-diffusion',
    name: 'Stable Video Diffusion',
    description: 'High-quality video generation from images',
    version: 'stability-ai/stable-video-diffusion-img2vid-xt:3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438'
  },
  {
    id: 'animate-diff',
    name: 'AnimateDiff',
    description: 'Animate images with motion',
    version: 'lucataco/animate-diff:beecf59c4aee8d81bf04f0381033dfa10dc16e845b4ae00d281e2fa377e48a9f'
  },
  {
    id: 'damo-text-to-video',
    name: 'DAMO Text-to-Video',
    description: 'Generate videos from images with text guidance',
    version: 'cjwbw/damo-text-to-video:1e205ea73084bd17a0a3b43396e49ba0d6bc2e754e9283b2df49fad2dcf95755'
  }
]

export default function Home() {
  const [selectedModel, setSelectedModel] = useState(models[0])
  const [imageUrl, setImageUrl] = useState<string>('')
  const [prompt, setPrompt] = useState('')
  const [videoUrl, setVideoUrl] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const handleGenerate = async () => {
    if (!imageUrl) {
      setError('Please upload an image first')
      return
    }

    setLoading(true)
    setError('')
    setVideoUrl('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl,
          prompt,
          model: selectedModel.version,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video')
      }

      setVideoUrl(data.videoUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🎬 Image to Video Generator
          </h1>
          <p className="text-xl text-gray-300">
            Transform your images into stunning videos with AI
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Input */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  1. Upload Image
                </h2>
                <ImageUploader onImageUpload={setImageUrl} />
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  2. Select Model
                </h2>
                <ModelSelector
                  models={models}
                  selectedModel={selectedModel}
                  onSelectModel={setSelectedModel}
                />
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  3. Add Prompt (Optional)
                </h2>
                <PromptInput prompt={prompt} onPromptChange={setPrompt} />
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading || !imageUrl}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Video...
                  </span>
                ) : (
                  '🎥 Generate Video'
                )}
              </button>
            </div>

            {/* Right Column - Output */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
              <h2 className="text-2xl font-semibold text-white mb-4">
                Generated Video
              </h2>
              <VideoResult
                videoUrl={videoUrl}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
