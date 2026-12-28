function Container({ children, maxWidth }) {
  // The content between <Container> tags arrives as props.children.
  return <div className="container" style={{ maxWidth }}>{children}</div>;
}

export default Container;
