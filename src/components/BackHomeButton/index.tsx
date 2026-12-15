import Link from 'next/link'
import { FC } from 'react'

import * as styles from './BackHomeButton.styles'

const BackHomeButton: FC = () => {
  return (
    <div css={styles.button}>
      <Link href="/">トップへ戻る</Link>
    </div>
  )
}

export default BackHomeButton
