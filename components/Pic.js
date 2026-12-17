export default function Pic({ n, alt = '', sizes = '50vw', ...r }) {
  return <img src={`/img/${n}.webp`} srcSet={`/img/${n}-s.webp 750w, /img/${n}.webp 1500w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" {...r} />;
}
