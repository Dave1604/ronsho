import { useState } from 'react'

interface PriceRangeSliderProps {
  min: number
  max: number
  step?: number
  value: [number, number]
  onChange: (value: [number, number]) => void
}

export default function PriceRangeSlider({ min, max, step = 5000, value, onChange }: PriceRangeSliderProps) {
  const [localValue, setLocalValue] = useState(value)

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Math.min(Number(e.target.value), localValue[1] - step)
    const updated: [number, number] = [newMin, localValue[1]]
    setLocalValue(updated)
    onChange(updated)
  }

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Math.max(Number(e.target.value), localValue[0] + step)
    const updated: [number, number] = [localValue[0], newMax]
    setLocalValue(updated)
    onChange(updated)
  }

  const minPercent = ((localValue[0] - min) / (max - min)) * 100
  const maxPercent = ((localValue[1] - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span style={{ fontSize: '13px', fontWeight: 600 }}>₦{localValue[0].toLocaleString()}</span>
        <span style={{ fontSize: '13px', fontWeight: 600 }}>₦{localValue[1].toLocaleString()}</span>
      </div>

      <div className="relative h-2 rounded-full" style={{ background: '#e8e8e4' }}>
        {/* Active range track */}
        <div
          className="absolute h-full rounded-full"
          style={{
            background: '#FFC015',
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        {/* Min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localValue[0]}
          onChange={handleMinChange}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer"
          style={{ accentColor: '#FFC015' }}
        />

        {/* Max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localValue[1]}
          onChange={handleMaxChange}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer"
          style={{ accentColor: '#FFC015' }}
        />
      </div>
    </div>
  )
}
