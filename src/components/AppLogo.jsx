/* AppLogo – renders the deXat logo in a circle */
export default function AppLogo({ size = 56, border = true, style = {} }) {
  return (
    <img
      src="/assets/img/logo.png"
      alt="deXat Logo"
      onError={e => { e.target.src = '/assets/logo.jpg'; }}
      style={{
        width:        size,
        height:       size,
        borderRadius: '50%',
        objectFit:    'cover',
        objectPosition: 'center',
        border:       border ? '2.5px solid rgba(255,255,255,0.35)' : 'none',
        flexShrink:   0,
        ...style,
      }}
    />
  );
}
