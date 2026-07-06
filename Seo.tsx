import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title?: string;
  description?: string;
}

export default function Seo({
  title = 'Mononofu — The Way of the Blade | Cinematic Samurai Experience',
  description = 'A cinematic 3D journey through Japanese mythology — a lone samurai, a glowing katana, and the falling sakura of a battle fought between honor and oblivion.',
}: SeoProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Helmet>
  );
}
