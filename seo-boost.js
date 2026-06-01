// SEO + Open Graph for Viral Shares
document.addEventListener('DOMContentLoaded', () => {
    const meta = document.createElement('meta');
    meta.property = 'og:title';
    meta.content = 'ConnectSphere PRO - Gamified Social Universe';
    document.head.appendChild(meta);
    
    // Dynamic meta updater for posts
    const observer = new MutationObserver(() => {
        document.title = 'ConnectSphere - New Post Live! ✨';
        setTimeout(() => document.title = 'ConnectSphere PRO', 2000);
    });
    observer.observe(document.getElementById('postsFeed'), { childList: true });
    
    // Schema.org for rich snippets
    const schema = {
        "@context": "https://schema.org",
        "@type": "SocialMediaPosting",
        "name": "ConnectSphere Post"
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
});
