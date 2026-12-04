import { CredentialBadge } from '../ui/CredentialBadge';

interface CertificationBadgeProps {
  id?: string;
  tier: 'Professional' | 'Associate';
  label: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Renders the verified official credential badge image for earned certifications.
 * Delegates to CredentialBadge so all authentic Credly/AWS badges share one source of truth.
 */
export function CertificationBadge({
  id,
  label,
  size = 'lg',
}: CertificationBadgeProps) {
  return (
    <CredentialBadge
      credentialIdOrName={id ?? label}
      label={label}
      size={size}
    />
  );
}
