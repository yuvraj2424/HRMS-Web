import { memo, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = memo(({ children, className = '' }: CardProps) => {
  return <div className={`bg-white p-4 rounded-xl shadow-sm ${className}`}>{children}</div>;
});

Card.displayName = 'Card';

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

const CardHeader = memo(({ children, className = '' }: CardHeaderProps) => {
  return <div className={`p-2 ${className}`}>{children}</div>;
});

CardHeader.displayName = 'CardHeader';

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

const CardBody = memo(({ children, className = '' }: CardBodyProps) => {
  return <div className={`p-2 ${className}`}>{children}</div>;
});

CardBody.displayName = 'CardBody';

export { Card, CardHeader, CardBody };
