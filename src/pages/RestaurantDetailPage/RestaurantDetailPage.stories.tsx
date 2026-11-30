import preview from '../../../.storybook/preview';
import { http, HttpResponse, delay } from 'msw'
import { expect, mocked } from 'storybook/test'

import { BASE_URL } from '../../api'
import { restaurantsCompleteData } from '../../stub/restaurants'
import { cartItems } from '../../stub/cart-items'
import { withDeeplink } from '../../../.storybook/withDeeplink'

import { RestaurantDetailPage } from './RestaurantDetailPage'
import { getCurrency } from '../../helpers/getCurrency'

const meta = preview.meta({
  title: 'Pages/RestaurantDetailPage',
  component: RestaurantDetailPage,
  decorators: [withDeeplink],
  parameters: {
    layout: 'fullscreen',
    deeplink: {
      route: '/restaurants/1',
      path: '/restaurants/:id',
    },
    msw: {
      handlers: [
        http.get(BASE_URL, () => {
          return HttpResponse.json(restaurantsCompleteData[0])
        }),
      ],
    },
  },
  render: () => {
    return (
      <>
        <RestaurantDetailPage />
        <div id="modal" />
      </>
    )
  },
})

export const Success = meta.story({
  play: async ({ canvas }) => {
    const item = await canvas.findByText(/Burger Kingdom/i)
    await expect(item).toBeInTheDocument()
  },
})

export const WithModalOpen = meta.story({
  ...Success.input,
  play: async (context) => {
    await Success.play(context)
    const item = await context.canvas.findByText(/Cheeseburger/i)
    await context.userEvent.click(item)
    await expect(context.canvas.getByTestId('modal')).toBeInTheDocument()
  },
})

export const WithItemsInTheCart = meta.story({
  parameters: {
    store: {
      initialState: { cart: { items: cartItems } },
    },
  },
})
export const WithItemsInTheCartDollarCurrency = meta.story({
  ...WithItemsInTheCart.input,
  beforeEach: async () => {
    mocked(getCurrency).mockReturnValue('USD')
  },
})

export const Loading = meta.story({
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/3Q1HTCalD0lJnNvcMoEw1x/Mealdrop?node-id=2152%3A3158',
    },
    msw: {
      handlers: [
        http.get(BASE_URL, async () => {
          await delay('infinite')
        }),
      ],
    },
  },
  play: async ({ canvas }) => {
    // @droppy-ui/design-system's Spinner exposes its loading state via
    // role="status" rather than main's local Spinner's visible
    // "Looking for some food..." copy.
    const item = await canvas.findByRole('status')
    await expect(item).toBeInTheDocument()
  },
})

export const NotFound = meta.story({
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/3Q1HTCalD0lJnNvcMoEw1x/Mealdrop?node-id=1097%3A3785',
    },
    msw: {
      handlers: {
        error: http.get(BASE_URL, () => {
          return HttpResponse.json(null, { status: 404 })
        }),
      },
    },
  },
  play: async ({ canvas }) => {
    const item = await canvas.findByText(/We can't find this page/i)
    await expect(item).toBeInTheDocument()
  },
})

export const Error = meta.story({
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/3Q1HTCalD0lJnNvcMoEw1x/Mealdrop?node-id=1091%3A4537',
    },
    msw: {
      handlers: [
        http.get(BASE_URL, () => {
          return HttpResponse.json({}, { status: 500 })
        }),
      ],
    },
  },
  play: async ({ canvas, step }) => {
    await step('Name of step', async () => {
      const item = await canvas.findByText(/Something went wrong!/i)
      await expect(item).toBeInTheDocument()
    })
  },
})
