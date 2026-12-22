import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';

import { blogPosts } from '../../../data/blogPosts';
import NotFound from '../NotFound';
import './Blog.css';

export default function BlogPost() {
    const { slug } = useParams();
    const post = blogPosts.find((blogPost) => blogPost.slug === slug);

    if (!post) {
        return <NotFound />;
    }

    return (
        <main className="blog-article">
            <p className="blog-article__back">
                <Link to="/blog">All posts</Link>
            </p>
            <article>
                <h1>{post.title}</h1>
                {post.date && (
                    <time className="blog-post-date" dateTime={post.date}>
                        {post.date}
                    </time>
                )}
                <div className="blog-article__content">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
            </article>
        </main>
    );
}
