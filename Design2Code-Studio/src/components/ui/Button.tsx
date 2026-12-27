import type { ButtonHTMLAttributes, ReactNode } from 'react';
type Variant = 'primary' | 'secondary' | 'ghost';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; icon?: ReactNode }
export function Button({ variant = 'secondary', icon, children, className = '', ...props }: Props) {
  return <button {...props} className={`btn btn-${variant} ${className}`}>
    {icon && <span aria-hidden="true" className="button-icon">{icon}</span>}{children}
  </button>;
}
