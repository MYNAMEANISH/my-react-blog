// src/components/PostList.jsx
import React from 'react';
import { posts } from '../posts.js'; // Import the data
import './PostList.css'; // We will create this file next

function PostList() {
  return (
    <div className="post-list">
      {posts.map(post => (
        // The "key" is essential for React to keep track of each item in a list.
        <article key={post.id} className="post-preview">
          <h2>{post.title}</h2>
          <p className="post-date">{post.date}</p>
          <p>{post.excerpt}</p>
          <a href="#" className="read-more-btn">Read More</a>
        </article>
      ))}
    </div>
  );
}

export default PostList;