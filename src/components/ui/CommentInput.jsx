import { useState } from 'react'
import './styles/CommentInput.css'

function CommentInput({ onSubmit, userImage }) {
  const [text, setText] = useState('')

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text)
      setText('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="comment-input">
      <img src={userImage || 'https://picsum.photos/100/100?random=0'} alt="Usuario" className="comment-input__avatar" />
      <div className="comment-input__container">
        <input
          type="text"
          placeholder="Escribe un comentario..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="comment-input__field"
        />
        {text.trim() && (
          <button className="comment-input__submit" onClick={handleSubmit}>
            Publicar
          </button>
        )}
      </div>
    </div>
  )
}

export default CommentInput