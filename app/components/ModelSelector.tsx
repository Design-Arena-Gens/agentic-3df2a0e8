'use client'

interface Model {
  id: string
  name: string
  description: string
  version: string
}

interface ModelSelectorProps {
  models: Model[]
  selectedModel: Model
  onSelectModel: (model: Model) => void
}

export default function ModelSelector({
  models,
  selectedModel,
  onSelectModel,
}: ModelSelectorProps) {
  return (
    <div className="space-y-3">
      {models.map((model) => (
        <button
          key={model.id}
          onClick={() => onSelectModel(model)}
          className={`w-full text-left p-4 rounded-lg transition-all ${
            selectedModel.id === model.id
              ? 'bg-purple-500 text-white shadow-lg scale-105'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          <div className="font-semibold text-lg">{model.name}</div>
          <div className="text-sm opacity-90 mt-1">{model.description}</div>
        </button>
      ))}
    </div>
  )
}
