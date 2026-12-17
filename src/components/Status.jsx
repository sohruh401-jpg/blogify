export function PostsSkeleton({ count = 3 }) {
  return (
    <div className="posts-grid">
      {Array.from({ length: count }, (_, i) => (
        <div className="post-card skeleton" key={i} aria-hidden="true">
          <div className="sk sk-img" />
          <div className="post-card-body">
            <div className="sk sk-line short" />
            <div className="sk sk-line" />
            <div className="sk sk-line" />
            <div className="sk sk-line half" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-outline btn-sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
