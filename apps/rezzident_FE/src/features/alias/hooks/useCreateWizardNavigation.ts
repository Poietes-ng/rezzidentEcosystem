import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { MAX_ALIAS_LIMIT } from '../constants/createWizard'
import { useAliases } from './useAliases'
import type { MutableRefObject } from 'react'
import type { CreateWizardSubStep } from '../constants/createWizard'

export interface UseCreateWizardNavigationOptions {
  subStep: CreateWizardSubStep
  usedCustomRelationship: boolean
  hasCreatedRef: MutableRefObject<boolean>
  setSubStep: (step: CreateWizardSubStep) => void
}

export interface UseCreateWizardNavigationReturn {
  handleDone: () => void
  handleBack: () => void
}

export function useCreateWizardNavigation({
  subStep,
  usedCustomRelationship,
  hasCreatedRef,
  setSubStep,
}: UseCreateWizardNavigationOptions): UseCreateWizardNavigationReturn {
  const navigate = useNavigate()
  const { data: aliasListData } = useAliases(false)

  useEffect(() => {
    if (
      subStep !== 'success' &&
      !hasCreatedRef.current &&
      aliasListData &&
      aliasListData.members.length >= MAX_ALIAS_LIMIT
    ) {
      void navigate({ to: '/alias', replace: true })
    }
  }, [aliasListData, hasCreatedRef, navigate, subStep])

  useEffect(() => {
    if (subStep !== 'success' || typeof window === 'undefined') return
    const onPopState = (): void => {
      void navigate({ to: '/alias', replace: true })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [navigate, subStep])

  function handleDone(): void {
    void navigate({ to: '/alias', replace: true })
  }

  function handleBack(): void {
    if (subStep === 'success') return handleDone()
    if (subStep === 'permissions') {
      return setSubStep(usedCustomRelationship ? 'custom-relationship' : 'relationship')
    }
    if (subStep === 'custom-relationship') return setSubStep('relationship')
    if (subStep === 'relationship') return setSubStep('name')
    void navigate({ to: '/alias' })
  }

  return {
    handleDone,
    handleBack,
  }
}
