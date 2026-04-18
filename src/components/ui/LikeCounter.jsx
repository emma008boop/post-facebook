import './styles/LikeCounter.css'

function LikeCounter({ count, reaction }) {
  return (
    <div className="like-counter">
      {reaction && <span>{reaction}</span>}
      <span>{count}</span>
    </div>
  )
}

function CommentShareCounter({ comments, shares }) {
  return (
    <div className="comment-share-counter">
      {comments > 0 && <span>{comments} comentarios</span>}
      {shares > 0 && <span>{shares} compartidos</span>}
    </div>
  )
}

export { LikeCounter, CommentShareCounter }