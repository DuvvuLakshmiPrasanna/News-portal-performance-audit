const featuredImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250"><rect width="400" height="250" fill="#1f2937"/><circle cx="320" cy="70" r="48" fill="#3b82f6" opacity="0.72"/><text x="28" y="108" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="700">AI Breakthrough</text><text x="28" y="150" fill="#d1d5db" font-family="Arial, sans-serif" font-size="16">Breaking News Portal</text></svg>'
)}`;

const featuredArticle = {
  id: 1,
  title: "Breaking: Revolutionary AI Breakthrough Announced",
  excerpt:
    "Scientists unveil groundbreaking artificial intelligence system that could transform multiple industries.",
  content: `In a stunning announcement that has reverberated through the tech industry, researchers at leading institutions revealed a revolutionary artificial intelligence system that promises to reshape how we approach complex problem-solving. The breakthrough, years in the making, represents a fundamental shift in machine learning capabilities.

The new system demonstrates unprecedented ability to understand and process natural language, with applications spanning healthcare, finance, and scientific research. Industry experts are already projecting significant implications for global markets.

Dr. Sarah Chen, lead researcher on the project, stated: "We've crossed a threshold that we thought was still years away. This isn't just an incremental improvement—it's a paradigm shift in how machines can assist human cognition."

The implications are profound. In healthcare, the system has shown ability to assist in diagnostic processes with remarkable accuracy. Financial institutions are exploring applications in risk assessment and fraud detection. Academic researchers see potential in accelerating discovery across multiple scientific disciplines.

However, the announcement also raises important questions about artificial intelligence safety, ethical guidelines, and workforce implications. Tech leaders and policymakers are already convening to discuss regulatory frameworks.

The research team plans to release a limited version of the system to select academic institutions next quarter, with broader availability expected within the year. This measured approach reflects the careful consideration being given to the technology's deployment.

Investment firms are already evaluating the commercial potential, with several venture capital funds expressing interest in related applications. The broader AI sector has responded with considerable enthusiasm, with several startups announcing new initiatives building on similar approaches.

The full technical paper is expected to be published in a leading peer-reviewed journal next month, allowing the global research community to examine the methodology and results in detail.`,
  author: "Dr. Sarah Chen",
  date: "2026-06-04",
  image: featuredImage,
};

export default featuredArticle;