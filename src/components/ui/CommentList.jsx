import './styles/CommentList.css'

function CommentList({ comments }) {
  if (!comments || comments.length === 0) return null

  return (
    <div className="comment-list">
      {comments.map((comment, index) => (
        <div key={index} className="comment-item">
          <img src={comment.userImage || 'https://picsum.photos/100/100?random=0'} alt={comment.userName} className="comment-item__avatar" />
          <div className="comment-item__content">
            <div>
              <span className="comment-item__name">{comment.userName}</span>
              <span className="comment-item__text"> {comment.text}</span>
            </div>
            {comment.time && <span className="comment-item__time">{comment.time}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

export default CommentList