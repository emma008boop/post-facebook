import './styles/UserAvatar.css'

function UserAvatar({ name, image, size = 'small', onClick, className = '' }) {
  return (
    <div className={`user-avatar user-avatar--${size} ${className}`} onClick={onClick}>
      <img
        src={image || 'https://picsum.photos/100/100?random=0'}
        alt={name}
        className="user-avatar__image"
      />
      <span className="user-avatar__name">{name}</span>
    </div>
  )
}

export default UserAvatar