import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, image }) {
  const fullTitle = title
    ? `${title} | K Wood Works`
    : 'K Wood Works | Premium Furniture & Woodwork';
  const desc =
    description ||
    'Premium custom carpentry — modular kitchens, wardrobes, TV units, and bespoke furniture crafted with perfection.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
