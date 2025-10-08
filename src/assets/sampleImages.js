// Sample portrait images with 9:16 aspect ratio
export const sampleImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360&h=640&fit=crop&crop=center',
    alt: 'Mountain landscape portrait'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=360&h=640&fit=crop&crop=center',
    alt: 'Forest path portrait'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360&h=640&fit=crop&crop=center&sat=-100',
    alt: 'Ocean waves portrait'
  }
];

// Fallback images if Unsplash is not available
export const fallbackImages = [
  'https://picsum.photos/360/640?random=1',
  'https://picsum.photos/360/640?random=2', 
  'https://picsum.photos/360/640?random=3'
];