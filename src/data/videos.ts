export type VideoCategory =
  | 'Showreel'
  | '3D Trailer'
  | 'Amazon Product Video'
  | 'BookTok / Reels'
  | 'VFX';

export interface VideoEntry {
  id: string;
  title: string;
  subtitle?: string;
  category: VideoCategory;
  duration: string;
  thumbnail: string;
  /**
   * Direct MP4/WebM/OGG/MOV streams or YouTube/Vimeo embed URLs.
   * Pre-wired with live Cloudinary-hosted 3D book trailer masters
   * sourced from vertexxmediastudios.com (HTTP 200 · video/mp4).
   */
  url: string;
}

/**
 * Main studio showreel played from the Hero "Watch Our Showreel" button
 * and the 3D Video Studio hero CTA.
 */
export const heroShowreel: VideoEntry = {
  id: 'hero-showreel',
  title: 'NathechStudio — Flagship 3D Showreel',
  subtitle: 'Moonlit castle 3D staging, volumetric VFX, and cinematic book production.',
  category: 'Showreel',
  duration: '0:55',
  thumbnail:
    'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619893/book_trailer_Book_animation_44_cth9bk_1.jpg',
  url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619893/book_trailer_Book_animation_44_cth9bk_1.mp4',
};

/**
 * Studio reels featured on the Home page right below the Divisions grid,
 * on the Portfolio & 3D Showroom (/portfolio), and on /services/3d-video.
 */
export const studioReels: VideoEntry[] = [
  {
    id: 'reel-worldbuilding',
    title: 'Cinematic World-Building Showreel',
    subtitle: 'Full-stack 3D book animation and atmospheric environment staging.',
    category: 'Showreel',
    duration: '1:15',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619861/Book_animation_book_trailer_37_kwyfel.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619861/Book_animation_book_trailer_37_kwyfel.mp4',
  },
  {
    id: 'reel-fourth-wing',
    title: 'Fourth Wing — Enter the Empyrean',
    subtitle: 'Dragons, obsidian tension, and visceral fantasy narration.',
    category: '3D Trailer',
    duration: '1:05',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619874/Fourth_Wing_Enter_the_Empyrean.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619874/Fourth_Wing_Enter_the_Empyrean.mp4',
  },
  {
    id: 'reel-flagship-castle',
    title: 'NathechStudio 3D Flagship Reel',
    subtitle: 'Moonlit architectural camera sweep and dramatic lighting pass.',
    category: 'Showreel',
    duration: '0:55',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619893/book_trailer_Book_animation_44_cth9bk_1.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619893/book_trailer_Book_animation_44_cth9bk_1.mp4',
  },
  {
    id: 'reel-vfx-reveal',
    title: 'High-Impact 3D Reveal & VFX Teaser',
    subtitle: '3D hardcover reveal, ember sparks, and custom title polish.',
    category: 'VFX',
    duration: '0:45',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619856/book_trailer_Book_animation_10_okldxg.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619856/book_trailer_Book_animation_10_okldxg.mp4',
  },
];

/**
 * 3D book trailers, VFX cuts, Amazon product videos, and vertical
 * BookTok/Reels ad cuts for Portfolio & 3D Showroom (/portfolio).
 */
export const portfolioVideos: VideoEntry[] = [
  {
    id: 'pf-video-dark-romance',
    title: 'Dark Romance / Romantasy 3D Trailer',
    subtitle: 'Dragons, obsidian tension, and visceral fantasy narration.',
    category: '3D Trailer',
    duration: '1:05',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619874/Fourth_Wing_Enter_the_Empyrean.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619874/Fourth_Wing_Enter_the_Empyrean.mp4',
  },
  {
    id: 'pf-video-scifi-fantasy',
    title: 'Sci-Fi / Fantasy 3D Book Trailer',
    subtitle: 'Epic 3D camera sweeps and luminous atmospheric particles.',
    category: '3D Trailer',
    duration: '1:10',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619911/book_trailer_Book_animation_42_u9h6iv.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619911/book_trailer_Book_animation_42_u9h6iv.mp4',
  },
  {
    id: 'pf-video-thriller',
    title: 'Thriller / Suspense — VFX Cut',
    subtitle: 'Moody noir depth, ticking pulse percussion, and razor-sharp cuts.',
    category: 'VFX',
    duration: '1:00',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619895/book_trailer_Book_animation_37_bq50x6.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619895/book_trailer_Book_animation_37_bq50x6.mp4',
  },
  {
    id: 'pf-video-nonfiction',
    title: 'Non-Fiction / Memoir Amazon Product Video',
    subtitle: 'Editorial gravitas, kinetic typography, and authoritative pacing.',
    category: 'Amazon Product Video',
    duration: '1:05',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619881/book_trailer_Book_animation_31_cy8keh.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619881/book_trailer_Book_animation_31_cy8keh.mp4',
  },
  {
    id: 'pf-video-end-of-everything',
    title: 'The End of Everything — BookTok Cut',
    subtitle: 'Vertical BookTok hook built for high-retention mobile feeds.',
    category: 'BookTok / Reels',
    duration: '0:24',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619953/The_End_of_Everything_Trailer_-_Trim.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619953/The_End_of_Everything_Trailer_-_Trim.mp4',
  },
  {
    id: 'pf-video-hell-heavens',
    title: 'Hell in the Heavens — 3D Vertical Reel',
    subtitle: 'Vertical 3D suspense reel tailored for Reels & TikTok ads.',
    category: 'BookTok / Reels',
    duration: '0:28',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619904/Hell_in_the_Heavens_3d_Book_Trailer.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619904/Hell_in_the_Heavens_3d_Book_Trailer.mp4',
  },
];

/**
 * Format preview videos for the 3D Cinematic Video Studio (/services/3d-video).
 */
export const service3dVideos: VideoEntry[] = [
  {
    id: 's3d-theatrical',
    title: '3D Theatrical Book Trailers',
    subtitle: 'Epic 3D camera sweeps, smoke & particle VFX, and orchestral narration.',
    category: '3D Trailer',
    duration: '1:10',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619911/book_trailer_Book_animation_42_u9h6iv.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619911/book_trailer_Book_animation_42_u9h6iv.mp4',
  },
  {
    id: 's3d-booktok',
    title: 'BookTok & Reels Vertical Cuts',
    subtitle: 'High-velocity 9:16 cuts built for TikTok, Instagram Reels & paid ads.',
    category: 'BookTok / Reels',
    duration: '0:24',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619953/The_End_of_Everything_Trailer_-_Trim.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619953/The_End_of_Everything_Trailer_-_Trim.mp4',
  },
  {
    id: 's3d-amazon',
    title: 'Amazon Product Carousel Videos',
    subtitle: 'Editorial storefront video loops engineered for direct listing conversion.',
    category: 'Amazon Product Video',
    duration: '1:05',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619881/book_trailer_Book_animation_31_cy8keh.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619881/book_trailer_Book_animation_31_cy8keh.mp4',
  },
  {
    id: 's3d-voiceover-vfx',
    title: 'Voiceover, VFX & Sonic Branding',
    subtitle: 'Moody noir suspense cuts paired with custom cinema sound design.',
    category: 'VFX',
    duration: '1:00',
    thumbnail:
      'https://res.cloudinary.com/xwukpuri/video/upload/so_2,f_auto,q_auto/v1794619895/book_trailer_Book_animation_37_bq50x6.jpg',
    url: 'https://res.cloudinary.com/xwukpuri/video/upload/f_auto,q_auto/v1794619895/book_trailer_Book_animation_37_bq50x6.mp4',
  },
];

export const ALL_VIDEOS: VideoEntry[] = [
  heroShowreel,
  ...studioReels,
  ...portfolioVideos,
  ...service3dVideos,
];
