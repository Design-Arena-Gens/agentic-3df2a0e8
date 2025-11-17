'use client'

interface PromptInputProps {
  prompt: string
  onPromptChange: (prompt: string) => void
}

export default function PromptInput({ prompt, onPromptChange }: PromptInputProps) {
  return (
    <div>
      <textarea
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        placeholder="Describe the motion or scene you want... (e.g., 'camera zooming in slowly', 'waves moving gently', 'person walking forward')"
        rows={4}
        className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
      />
      <p className="text-gray-300 text-sm mt-2">
        💡 Tip: Be specific about the motion and camera movement you want
      </p>
    </div>
  )
}
