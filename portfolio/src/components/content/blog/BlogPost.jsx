import ReactMarkdown from 'react-markdown';
import powershell from 'highlight.js/lib/languages/powershell';
import rehypeHighlight from 'rehype-highlight';
import { Link, useParams } from 'react-router-dom';
import { common } from 'lowlight';

import { blogPosts } from '../../../data/blogPosts';
import NotFound from '../NotFound';
import 'highlight.js/styles/github-dark.css';
import './Blog.css';

const rehypePlugins = [
    [rehypeHighlight, { languages: { ...common, powershell } }],
];

function remarkHtmlBreaks() {
    return (tree) => {
        function replaceHtmlBreaks(node) {
            if (!Array.isArray(node.children)) {
                return;
            }

            node.children = node.children.flatMap((child) => {
                if (child.type === 'html') {
                    const breaks = child.value.match(/<br\s*\/?>/gi);
                    const remainingHtml = child.value.replace(/<br\s*\/?>/gi, '').trim();

                    if (breaks && !remainingHtml) {
                        return breaks.map(() => ({ type: 'break' }));
                    }
                }

                replaceHtmlBreaks(child);
                return [child];
            });
        }

        replaceHtmlBreaks(tree);
    };
}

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
                    <ReactMarkdown
                        remarkPlugins={[remarkHtmlBreaks]}
                        rehypePlugins={rehypePlugins}
                    >
                        {post.content}
                    </ReactMarkdown>
                </div>
            </article>
        </main>
    );
}
