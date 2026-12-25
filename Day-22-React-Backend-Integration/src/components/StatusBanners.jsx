export function LoadingBanner({ message = 'Communicating with Spring Boot API...' }) {
  return (
    <div className="status-banner loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="status-banner error" role="alert">
      <div>
        <strong>API Error:</strong> {message}
      </div>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
