import React from 'react';

/**
 * Reusable Button Component example
 * Avoids raw HTML repeating, keeps styles uniform across app.
 */
export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled,
    ...props
}) {
    const baseClasses = 'btn';
    const variantClasses = `btn-${variant}`;
    const sizeClasses = `btn-${size}`;

    return (
        <button
            className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
