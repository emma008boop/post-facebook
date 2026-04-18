import { useState } from 'react'
import './styles/ActionBar.css'

const reactions = [
  { icon: '👍', color: '#1877f2' },
  { icon: '❤️', color: '#e41e3f' },
  { icon: '😄', color: '#f7b928' },
  { icon: '😮', color: '#f7b928' },
  { icon: '😢', color: '#f7b928' },
  { icon: '😡', color: '#e41e3f' },
]

function ActionButton({ icon, label, onClick, isReaction, activeIcon, onReactionSelect }) {
  const [isHovered, setIsHovered] = useState(false)
  const [showReactions, setShowReactions] = useState(false)
  const [selectedReaction, setSelectedReaction] = useState(null)

  const getCurrentIcon = () => {
    if (selectedReaction) return selectedReaction
    if (isReaction && isHovered) return activeIcon || '❤️'
    return icon
  }

  const getCurrentColor = () => {
    const r = reactions.find(r => r.icon === (selectedReaction || (isHovered && isReaction ? activeIcon : icon)))
    return r?.color || '#65676b'
  }

  const handleSelect = (r) => {
    setSelectedReaction(r.icon)
    setShowReactions(false)
    if (onReactionSelect) onReactionSelect(r.icon, true)
  }

  const toggle = () => {
    if (!isReaction) { if (onClick) onClick(); return }
    if (selectedReaction) { setSelectedReaction(null); if (onReactionSelect) onReactionSelect(null, false) }
    else setShowReactions(!showReactions)
  }

  return (
    <div style={{ position: 'relative' }}>
      {showReactions && (
        <div className="reactions-popup" onClick={e => e.stopPropagation()}>
          {reactions.map((r, i) => (
            <span key={i} className="reaction-option" onClick={() => handleSelect(r)}>{r.icon}</span>
          ))}
        </div>
      )}
      <button
        className={`action-btn ${selectedReaction ? 'action-btn--active' : ''}`}
        style={{ color: getCurrentColor(), fontWeight: selectedReaction ? '600' : '500' }}
        onMouseEnter={() => isReaction && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={toggle}
      >
        <span className="action-btn__icon" style={{ transform: isHovered && isReaction ? 'scale(1.3)' : 'scale(1)' }}>{getCurrentIcon()}</span>
        <span>{label}</span>
      </button>
    </div>
  )
}

function ActionBar({ onLike, onComment, onShare }) {
  return (
    <div className="action-bar">
      <ActionButton icon="👍" label="Me gusta" isReaction activeIcon="❤️" onReactionSelect={onLike} />
      <ActionButton icon="💬" label="Comentar" onClick={onComment} />
      <ActionButton icon="↗️" label="Compartir" onClick={onShare} />
    </div>
  )
}

export default ActionBar