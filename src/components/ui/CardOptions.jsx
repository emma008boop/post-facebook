import { useState } from 'react'
import './styles/CardOptions.css'

function CardOptions({ onClose, onReport, onSave, onCopy }) {
  const [showMenu, setShowMenu] = useState(false)

  const options = [
    { icon: '🔖', label: 'Guardar publicación', action: onSave },
    { icon: '📋', label: 'Copiar enlace', action: onCopy },
    { icon: '🚩', label: 'Reportar publicación', action: onReport },
  ]

  return (
    <div className="card-options">
      <div style={{ position: 'relative' }}>
        <button className="card-options__btn" onClick={() => setShowMenu(!showMenu)} title="Más opciones">
          <span className="card-options__icon">⋮</span>
        </button>
        {showMenu && (
          <div className="card-options__menu">
            {options.map((option, index) => (
              <div key={index} className="card-options__menu-item" onClick={() => { if (option.action) option.action(); setShowMenu(false) }}>
                <span>{option.icon}</span>
                <span>{option.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <button className="card-options__btn" onClick={onClose} title="Cerrar">
        <span className="card-options__icon">✕</span>
      </button>
    </div>
  )
}

export default CardOptions