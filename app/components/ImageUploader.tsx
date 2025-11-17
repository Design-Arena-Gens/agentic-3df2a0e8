'use client'

import { useState } from 'react'

interface ImageUploaderProps {
  onImageUpload: (url: string) => void
}

export default function ImageUploader({ onImageUpload }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string>('')
  const [uploading, setUploading] = useState(false)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      setPreview(base64)
      onImageUpload(base64)
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setPreview(url)
    onImageUpload(url)
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-white mb-2 font-medium">
          Upload from computer
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-500 file:text-white hover:file:bg-purple-600 file:cursor-pointer"
        />
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex-1 h-px bg-gray-400"></div>
        <span className="text-gray-300">OR</span>
        <div className="flex-1 h-px bg-gray-400"></div>
      </div>

      <div>
        <label className="block text-white mb-2 font-medium">
          Enter image URL
        </label>
        <input
          type="url"
          placeholder="https://example.com/image.jpg"
          onChange={handleUrlChange}
          className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {preview && (
        <div className="mt-4">
          <p className="text-white mb-2 font-medium">Preview:</p>
          <div className="relative rounded-lg overflow-hidden bg-black/20">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-64 object-contain"
            />
          </div>
        </div>
      )}

      {uploading && (
        <div className="text-center text-white">
          <p>Uploading...</p>
        </div>
      )}
    </div>
  )
}
