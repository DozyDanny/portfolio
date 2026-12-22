import { Link } from 'react-router-dom';

import { blogPosts } from '../../data/blogPosts';
import './blog/Blog.css';

export default function Blog() {
    return (
        <main className="blog-list">
            <h1 style={{ paddingTop: 40, paddingBottom: 30 }} className="boujee-text">Blog</h1>
            {blogPosts.length === 0 ? (
                <p>There's nothing to see :(</p>
            ) : (
                <div className="blog-post-list">
                    {blogPosts.map((post) => (
                        <article className="blog-post-card" key={post.slug}>
                            <h2 className="blog-post-card__title">
                                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            </h2>
                            {post.date && (
                                <time className="blog-post-date" dateTime={post.date}>
                                    {post.date}
                                </time>
                            )}
                            {post.excerpt && <p>{post.excerpt}</p>}
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}
