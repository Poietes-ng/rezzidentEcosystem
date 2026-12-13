import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import type { ReactNode } from 'react'
import { ServerDowntimeError } from '#/shared/components/ui'
import { useOnlineStatus } from '#/shared/hooks/useOnlineStatus'
import { cn } from '#/shared/utils/cn'

export interface NetworkStatusBannerProps {
  onReconnect?: () => void
  className?: string
}

export function NetworkStatusBanner({
  onReconnect,
  className,
}: NetworkStatusBannerProps): ReactNode {
  const isOnline = useOnlineStatus()
  const queryClient = useQueryClient()

  const handleReconnect = useCallback((): void => {
    if (onReconnect) {
      onReconnect()
      return
    }
    void queryClient.refetchQueries({ type: 'active' })
  }, [onReconnect, queryClient])

  if (isOnline) return null

  return (
    <div className={cn('w-full px-6 pt-3', className)}>
      <ServerDowntimeError
        icon="wifi_off"
        title="No Internet connection"
        description="Unable to reach the server. Please check your Wi-Fi or mobile data and try again."
        buttonText="Reconnect"
        buttonTextColor="danger"
        onRetry={handleReconnect}
      />
    </div>
  )
}
