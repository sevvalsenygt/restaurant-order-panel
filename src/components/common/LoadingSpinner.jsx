function LoadingSpinner({ text = "Yükleniyor..." }) {
  return (
    <div className="d-flex align-items-center gap-2 text-secondary">
      <div className="spinner-border spinner-border-sm" role="status" />
      <span>{text}</span>
    </div>
  );
}

export default LoadingSpinner;