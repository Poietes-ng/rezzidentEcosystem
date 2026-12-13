// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'
import { NetworkStatusBanner } from '#/shared/components/layout'
import { ServerDowntimeError } from '#/shared/components/ui'

let mockIsOnline = true

vi.mock('#/shared/hooks/useOnlineStatus', () => ({
  useOnlineStatus: () => mockIsOnline,
}))

function createWrapper(
  queryClient: QueryClient,
): ({ children }: { children: ReactNode }) => ReactNode {
  return function Wrapper({ children }: { children: ReactNode }): ReactNode {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
}

describe('NetworkStatusBanner', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    mockIsOnline = true
    queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  })

  it('renders nothing when online and displays offline card when offline', () => {
    const wrapper = createWrapper(queryClient)
    const { rerender } = render(<NetworkStatusBanner />, { wrapper })

    expect(screen.queryByRole('alert')).toBeNull()

    mockIsOnline = false
    rerender(<NetworkStatusBanner />)

    const alert = screen.getByRole('alert')
    expect(alert.textContent).toContain('No Internet connection')
    expect(alert.textContent).toContain(
      'Unable to reach the server. Please check your Wi-Fi or mobile data and try again.',
    )
    expect(alert.textContent).toContain('wifi_off')
    expect(screen.getByRole('button', { name: 'Reconnect' })).toBeDefined()

    // Disappears automatically when back online
    mockIsOnline = true
    rerender(<NetworkStatusBanner />)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('refetches active queries on Reconnect and supports custom onReconnect override', () => {
    mockIsOnline = false
    const refetchSpy = vi.spyOn(queryClient, 'refetchQueries').mockResolvedValue()
    const wrapper = createWrapper(queryClient)

    const { rerender } = render(<NetworkStatusBanner />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: 'Reconnect' }))
    expect(refetchSpy).toHaveBeenCalledWith({ type: 'active' })

    const customReconnect = vi.fn()
    rerender(<NetworkStatusBanner onReconnect={customReconnect} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reconnect' }))
    expect(customReconnect).toHaveBeenCalledTimes(1)
  })
})

describe('ServerDowntimeError backward compatibility and extensions', () => {
  it('keeps default title, description, ! badge, and Retry button for existing consumers', () => {
    const handleRetry = vi.fn()
    render(<ServerDowntimeError onRetry={handleRetry} />)

    expect(screen.getByText('Server Downtime')).toBeDefined()
    expect(
      screen.getByText(
        'Our servers are currently undergoing maintenance. Please check back shortly.',
      ),
    ).toBeDefined()
    expect(screen.getByText('!')).toBeDefined()

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(handleRetry).toHaveBeenCalledTimes(1)
  })

  it('supports custom Material Symbols icon and danger buttonTextColor', () => {
    render(
      <ServerDowntimeError
        icon="wifi_off"
        title="No Internet connection"
        buttonText="Reconnect"
        buttonTextColor="danger"
        onRetry={vi.fn()}
      />,
    )

    expect(screen.getByText('wifi_off')).toBeDefined()
    const btn = screen.getByRole('button', { name: 'Reconnect' })
    expect(btn.style.getPropertyValue('--btn-text')).toBe('#C92727')
  })
})
