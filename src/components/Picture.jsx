import { forwardRef } from 'react';
import images from '../data/images.generated.json';
export default forwardRef(function Picture({ src, priority, ...props }, ref) {
  const { width, height, name, widths } = images[src];
  const logo = name === 'logo';
  return (
    <picture className="contents">
      {['avif', 'webp'].map((format) => (
        <source
          key={format}
          type={'image/' + format}
          srcSet={widths.map((w) => '/optimized/' + name + '-' + w + '.' + format + ' ' + w + 'w').join(', ')}
          sizes={logo ? '160px' : '(max-width: 960px) 95vw, 960px'}
        />
      ))}
      <img
        ref={ref}
        width={width}
        height={height}
        loading={priority || logo ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : undefined}
        decoding="async"
        src={src}
        {...props}
      />
    </picture>
  );
});
