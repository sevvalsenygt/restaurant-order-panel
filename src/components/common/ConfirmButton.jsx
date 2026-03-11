function ConfirmButton({
  children,
  className = "btn btn-outline-danger btn-sm",
  message = "Emin misiniz?",
  onConfirm,
  type = "button",
  disabled = false,
}) {
  const handleClick = () => {
    const confirmed = window.confirm(message);
    if (confirmed && onConfirm) {
      onConfirm();
    }
  };

  return (
    <button
      type={type}
      className={className}
      onClick={handleClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default ConfirmButton;