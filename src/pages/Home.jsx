import Card from '../components/ui/Card'
import { usePost } from '../hooks/usePost'

function Home() {
  const currentUser = {
    name: 'Juan Pérez',
    image: 'https://picsum.photos/100/100?random=10'
  }

  const initialComments = [
    { userName: 'María García', userImage: 'https://picsum.photos/100/100?random=1', text: '¡Muy buen post!', time: 'hace 1h' },
  ]

  const {
    likes,
    comments,
    shares,
    reaction,
    commentList,
    isVisible,
    handleLike,
    handleComment,
    handleCommentSubmit,
    handleShare,
    handleClose,
  } = usePost({
    likes: 42,
    comments: 10,
    shares: 5,
    commentList: initialComments,
  })

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
  }

  const cardContainerStyle = {
    width: '100%',
    maxWidth: '450px',
  }

  return (
    <div style={containerStyle}>
      {isVisible && (
        <div style={cardContainerStyle}>
          <Card
            content="¡Hola! Bienvenido a mi primera publicación en Facebook."
            image="https://picsum.photos/500/300?random=1"
            user={currentUser}
            headerDescription="Hace 2 horas"
            onClose={handleClose}
            likes={likes}
            comments={comments}
            shares={shares}
            reaction={reaction}
            commentList={commentList}
            onLike={handleLike}
            onComment={handleComment}
            onCommentSubmit={(text) => handleCommentSubmit(text, currentUser)}
            onShare={handleShare}
          />
        </div>
      )}
    </div>
  )
}

export default Home