export default function ProductImage({ src, alt = '', ...props }) {
  return <img {...props} src={src || '/product-placeholder.svg'} alt={alt} onError={(event) => {
    if (event.currentTarget.dataset.fallback) return;
    event.currentTarget.dataset.fallback = 'true';
    event.currentTarget.src = '/product-placeholder.svg';
  }} />;
}
