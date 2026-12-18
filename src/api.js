// Server link. In Netlify set VITE_API_URL to the server site link + /api
// Example: https://hero-cycle-server.netlify.app/api
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');

// Small image for fast load. Data will show first, image will fill slowly
export const smallImage = (picture, width = 600) => {
    if (picture && picture.includes('images.unsplash.com')) {
        return picture.replace(/w=\d+/, 'w=' + width) + '&q=60&auto=format&fit=crop';
    }
    return picture;
};
