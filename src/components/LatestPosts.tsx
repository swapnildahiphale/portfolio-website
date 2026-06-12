import blogIndex from "../data/blogIndex.json";
import "./styles/LatestPosts.css";

const LatestPosts = () => {
  const posts = [...blogIndex]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="latest-section section-container">
      <div className="latest-container">
        <h2>
          Latest <span>writing</span>
        </h2>
        <div className="latest-list">
          {posts.map((post) => (
            <a
              key={post.slug}
              className="latest-card"
              href={`/blog/${post.slug}`}
              data-cursor="disable"
            >
              <p className="latest-date">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <h3>{post.title}</h3>
              <p className="latest-desc">{post.description}</p>
            </a>
          ))}
        </div>
        <a className="latest-all" href="/blog" data-cursor="disable">
          All posts →
        </a>
      </div>
    </div>
  );
};

export default LatestPosts;
