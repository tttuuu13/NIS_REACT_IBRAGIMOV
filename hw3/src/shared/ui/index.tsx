import React from 'react';

// Spinner
export const Spinner: React.FC = () => (
  <div className="spinner-container">
    <div className="spinner" />
  </div>
);

// ErrorMessage
interface ErrorMessageProps {
  message: string;
}
export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="error-message">{message}</div>
);

// Button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  loading?: boolean;
  children: React.ReactNode;
}
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  loading = false,
  children,
  disabled,
  ...props
}) => (
  <button
    className={`btn btn-${variant}`}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? '...' : children}
  </button>
);

// Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export const Input: React.FC<InputProps> = ({ label, error, id, ...props }) => (
  <div className="input-group">
    {label && <label htmlFor={id}>{label}</label>}
    <input id={id} className={`input ${error ? 'input-error' : ''}`} {...props} />
    {error && <span className="input-error-msg">{error}</span>}
  </div>
);

// Card
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => (
  <div className={`card ${className} ${onClick ? 'card-clickable' : ''}`} onClick={onClick}>
    {children}
  </div>
);

// Badge
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}
export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default' }) => (
  <span className={`badge badge-${variant}`}>{children}</span>
);
