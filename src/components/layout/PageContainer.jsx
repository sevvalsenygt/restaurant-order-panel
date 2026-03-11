function PageContainer({ children }) {
  return (
    <div className="app-bg min-vh-100 py-4">
      <div className="container">{children}</div>
    </div>
  );
}

export default PageContainer;