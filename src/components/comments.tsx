import { CircularProgress, Typography } from '@mui/material'
import { useEffect } from 'react'

import { useAuth } from '@/context/auth-context'
import { useDatabase } from '@/hooks/useDatabase'
import { IComment } from '@/types/comment'
import { Avatar } from './avatar'
import { Comment } from './comment'
import { Flex } from './flex'

export function Comments() {
  const { data: comments } = useDatabase<IComment[]>('comments')

  const values = Object.values(comments)

  const { user } = useAuth()

  useEffect(() => {
    if (values.length > 0) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
    }
  }, [values.length])

  if (values.length === 0) {
    return (
      <Flex direction='column' sx={{ gap: 3, p: 3 }}>
        <CircularProgress />
        <Typography variant='body1'>Carregando..</Typography>
      </Flex>
    )
  }

  return (
    <>
      {values.map((comment, index) => {
        const isCurrentUser = user?.uid === comment.user.id
        return (
          <Flex key={comment.user.id + index} sx={{ px: 3, alignSelf: isCurrentUser ? 'end' : 'start' }}>
            <Comment.Root sx={{ flexDirection: isCurrentUser ? 'row-reverse' : 'row' }}>
              {!isCurrentUser && <Avatar displayName={comment.user.name} />}
              <Comment.Body>
                {!isCurrentUser && (
                  <Comment.UserName>{comment.user.name}</Comment.UserName>
                )}
                <Comment.Content>
                  {comment.content}
                </Comment.Content>
                <Comment.TimeStamp timestamp={comment.createdAt} />
              </Comment.Body>
            </Comment.Root>
          </Flex>
        )
      })}
    </>
  )
}
