import { Comments } from '@/components/comments'
import { Flex } from '@/components/flex'

export function Home() {
  return (
    <Flex
      direction='column'
      sx={{ alignItems: 'start', gap: 2, py: 2, maxWidth: 800 }}
    >
      <Comments />
    </Flex>
  )
}
