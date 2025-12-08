import React from 'react';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const Link: React.FC<LinkProps> = ({ href, children, className, onClick, ...props }) => {
  return (
    <a href={href} onClick={onClick} className={className} {...props}>
      {children}
    </a>
  );
};

export default Link;
