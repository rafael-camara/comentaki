import { Box, BoxProps, Typography, TypographyProps } from '@mui/material'

import { ComponentProps } from 'react'
import { Flex } from './flex'

const formatTimeStamp = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function CommentRoot({ sx, ...rest }: ComponentProps<typeof Flex>) {
  return <Flex {...rest} sx={{ gap: 1, alignItems: 'end', ...sx }} />
}

function Body({ sx, ...rest }: BoxProps) {
  return (
    <Box
      {...rest}
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, py: 1, px: 2, bgcolor: 'grey.200', borderRadius: 2, maxWidth: '30rem', ...sx }}
    />
  )
}

function UserName({ sx, ...rest }: TypographyProps) {
  return (
    <Typography
      {...rest}
      component='span'
      variant='body1'
      fontSize={14}
      fontWeight='600'
      mb={0.5}
      sx={{ ...sx }}
    />
  )
}


function TimeStamp({
  timestamp,
  sx,
  ...rest
}: TypographyProps & {
  timestamp: number
}) {
  return (
    <Typography
      variant='caption'
      color='text.secondary'
      {...rest}
      sx={{
        fontSize: 10,
        alignSelf: 'flex-end',
        lineHeight: 1,
        ...sx,
      }}
    >
      {formatTimeStamp(timestamp)}
    </Typography>
  )
}

function Content({ sx, ...rest }: TypographyProps) {
  return (
    <Typography
      {...rest}
      variant='body2'
      sx={{ m: 0, wordBreak: 'break-word', ...sx }}
    />
  )
}

export const Comment = {
  Root: CommentRoot,
  Body,
  UserName,
  TimeStamp,
  Content,
}
