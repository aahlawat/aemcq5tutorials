// add functionality that requires user consent here (analytics, martech, etc.)
const script = document.createElement('script');
script.src = 'https://analytics.example/tag.js';
script.async = true;
document.head.append(script);
