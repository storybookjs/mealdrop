import preview from '../../../.storybook/preview';

import { Breadcrumb } from '@droppy-ui/design-system'

const meta = preview.meta({
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
})

export const SingleItem = meta.story({
  args: {
    items: [{ label: 'categories' }],
  },
})

export const MultipleItems = meta.story({
  args: {
    items: [
      { label: 'home', href: '/' },
      { label: 'categories', href: '/categories' },
      { label: 'sushi' },
    ],
  },
})
