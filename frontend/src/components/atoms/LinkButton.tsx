import { Link, type LinkProps } from 'react-router-dom';
import '../../styles/components/button.css';

interface LinkButtonProps extends Omit<LinkProps, 'className'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

export function LinkButton({
  children,
  variant = 'primary',
  className = '',
  ...linkProps
}: LinkButtonProps) {
  return (
    <Link
      {...linkProps}
      className={`btn btn-${variant} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}

