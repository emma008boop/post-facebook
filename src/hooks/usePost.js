import { useState, useCallback } from 'react'

export function usePost(initialPost = {}) {
  const [likes, setLikes] = useState(initialPost.likes || 0)
  const [comments, setComments] = useState(initialPost.comments || 0)
  const [shares, setShares] = useState(initialPost.shares || 0)
  const [reaction, setReaction] = useState(initialPost.reaction || null)
  const [commentList, setCommentList] = useState(initialPost.commentList || [])
  const [isVisible, setIsVisible] = useState(true)

  const handleLike = useCallback((newReaction, isAdding) => {
    if (isAdding) {
      setLikes(prev => prev + 1)
      setReaction(newReaction)
    } else {
      setLikes(prev => Math.max(0, prev - 1))
      setReaction(null)
    }
  }, [])

  const handleComment = useCallback(() => {
    setComments(prev => prev + 1)
  }, [])

  const handleCommentSubmit = useCallback((text, user) => {
    const newComment = {
      ...user,
      text,
      time: 'Ahora'
    }
    setCommentList(prev => [...prev, newComment])
    setComments(prev => prev + 1)
  }, [])

  const handleShare = useCallback(() => {
    setShares(prev => prev + 1)
  }, [])

  const handleClose = useCallback(() => {
    setIsVisible(false)
  }, [])

  return {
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
  }
}