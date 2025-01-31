import { Calendar, Clock } from 'lucide-react';
import { BlogPost as BlogPostType } from '../types';
import { Link } from 'react-router-dom';

interface BlogPostProps {
  post: BlogPostType;
  preview?: boolean;
}

export function BlogPost({ post, preview = true }: BlogPostProps) {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8 transition-all duration-300">
      <div className="flex items-center mb-4">
        <img
          src={post.author.profilePic}
          alt={post.author.name}
          className="w-12 h-12 rounded-full mr-4 object-cover"
        />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            {post.author.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {post.author.regNumber}
          </p>
        </div>
      </div>

      <div className="group">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
        
        {post.previewImage && (
          <div className={`relative ${preview ? 'h-48' : 'h-96'} mb-4 overflow-hidden rounded-lg`}>
            <img
              src={post.previewImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        <div className={preview ? 'line-clamp-3 text-gray-700 dark:text-gray-300' : 'text-gray-700 dark:text-gray-300 whitespace-pre-line'}>
          {post.content}
        </div>

        {preview && (
          <Link 
            to={`/post/${post.id}`}
            className="mt-4 inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
          >
            <span>Read more</span>
          </Link>
        )}
      </div>
      
      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        <Calendar className="w-4 h-4 mr-1" />
        <span className="mr-4">{new Date(post.date).toLocaleDateString()}</span>
        <Clock className="w-4 h-4 mr-1" />
        <span>{post.readTime}</span>
      </div>
    </article>
  );
}