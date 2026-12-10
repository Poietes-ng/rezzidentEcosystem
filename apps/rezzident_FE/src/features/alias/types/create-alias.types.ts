import type { AliasPermissions } from './alias.types'

export interface CreateAliasNameStepProps {
  firstName: string
  lastName: string
  phoneDigits: string
  firstNameError: string | null
  lastNameError: string | null
  phoneError: string | null
  isCheckingPhone: boolean
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onPhoneChange: (rawValue: string) => void
  onSubmit: () => void
}

export interface CreateAliasRelationshipStepProps {
  relationship: string
  onRelationshipChange: (value: string) => void
  onSelectOthers: () => void
  onContinue: () => void
}

export interface CreateAliasCustomRelationshipStepProps {
  customRelationship: string
  onCustomRelationshipChange: (value: string) => void
  onContinue: () => void
}

export interface CreateAliasInput {
  firstName: string
  lastName: string
  phoneNumber: string
  relationship: string
  permissions: AliasPermissions
}

export interface CreateAliasPermissionsStepProps {
  permissions: AliasPermissions
  isSubmitting: boolean
  onPermissionChange: (key: keyof AliasPermissions, value: boolean) => void
  onSubmit: () => void
}

export interface CreateAliasSuccessStepProps {
  inviteCode: string
  onDone: () => void
}
