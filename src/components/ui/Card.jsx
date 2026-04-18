import { useState } from 'react'
import UserAvatar from './UserAvatar'
import CardOptions from './CardOptions'
import ActionBar from './ActionBar'
import CommentInput from './CommentInput'
import CommentList from './CommentList'
import { LikeCounter, CommentShareCounter } from './LikeCounter'
import './styles/Card.css'

function Card({ user, headerDescription, content, image, title, description, onClose, onLike, onComment, onShare, onCommentSubmit, likes, comments, shares, reaction, commentList, minHeight = '90vh', width = '100%' }) {
  const [showCommentInput, setShowCommentInput] = useState(false)

  const handleCommentClick = () => {
    setShowCommentInput(!showCommentInput)
    if (onComment) onComment()
  }

  const handleCommentSubmit = (text) => {
    if (onCommentSubmit) onCommentSubmit(text, user)
    setShowCommentInput(false)
  }

  return (
    <div className="card" style={{ minHeight, width }}>
      {user && (
        <div className="card__header">
          <div>
            <UserAvatar name={user.name} image={user.image} size="small" />
            {headerDescription && <p className="card__header-desc">{headerDescription}</p>}
          </div>
          <CardOptions onClose={onClose} onReport={() => {}} onSave={() => {}} onCopy={() => {}} />
        </div>
      )}
      {content && <div className="card__content-text"><p>{content}</p></div>}
      {image && <img src={image} alt={title} className="card__image" />}
      <div className="card__body">
        {title && <h3 className="card__title">{title}</h3>}
        {description && <p className="card__description">{description}</p>}
      </div>
      <div className="card__stats">
        <LikeCounter count={likes || 0} reaction={reaction} />
        <CommentShareCounter comments={comments || 0} shares={shares || 0} />
      </div>
      <ActionBar onLike={onLike} onComment={handleCommentClick} onShare={onShare} />
      {commentList && commentList.length > 0 && <CommentList comments={commentList} />}
      {showCommentInput && <CommentInput onSubmit={handleCommentSubmit} userImage={user?.image} />}
    </div>
  )
}

export default Card