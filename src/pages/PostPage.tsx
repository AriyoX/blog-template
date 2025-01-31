import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BlogPost } from '../components/BlogPost';
import { Layout } from '../components/Layout';
import { samplePosts } from '../data';

export function PostPage() {
  const { id } = useParams<{ id: string }>();
  const post = samplePosts.find(p => p.id === id);

  if (!post) {
    return (
      <Layout>
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Post not found</h1>
            <Link
              to="/"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to home
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex-grow py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to home
          </Link>
          <BlogPost post={post} preview={false} />
        </div>
      </div>
    </Layout>
  );
}