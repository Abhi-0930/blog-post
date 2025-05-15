import type { Post, Comment } from '@/types';

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with Microservices',
    content: 'Microservices architecture is becoming increasingly popular for building scalable and resilient applications. This post explores the fundamental concepts, benefits, and challenges of adopting a microservices approach. We will cover topics such as service decomposition, inter-service communication, and data management strategies. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    author: 'Alice Wonderland',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    summary: 'An introduction to microservices architecture, covering key concepts, benefits, and challenges.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
  {
    id: '2',
    title: 'Dockerizing Your Node.js Application',
    content: 'Docker simplifies the deployment process by containerizing applications. This guide walks you through dockerizing a Node.js application, from writing a Dockerfile to running your app in a container. We also touch upon best practices for building efficient and secure Docker images. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    author: 'Bob The Builder',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    summary: 'A step-by-step guide to containerizing a Node.js application using Docker.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
  {
    id: '3',
    title: 'Performance Optimization with Redis Caching',
    content: 'Caching is a crucial technique for improving application performance. This article discusses how Redis can be used as a caching layer to reduce latency and database load. We explore various caching patterns and provide examples of implementing Redis caching in a typical web application. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?',
    author: 'Charlie Brown',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    summary: 'Learn how to leverage Redis for caching to enhance your application\'s speed and efficiency.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
];

export const mockComments: Comment[] = [
  {
    id: 'c1',
    postId: '1',
    author: 'David Copperfield',
    content: 'Great introduction to microservices! Very clear and concise.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
  {
    id: 'c2',
    postId: '1',
    author: 'Eve Harrington',
    content: 'I found the section on service decomposition particularly helpful. Thanks!',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
  },
  {
    id: 'c3',
    postId: '2',
    author: 'Frankenstein',
    content: 'Super useful guide for Docker. Got my Node.js app running in a container in no time!',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  },
];

export const getPostById = async (id: string): Promise<Post | undefined> => {
  return mockPosts.find(post => post.id === id);
};

export const getCommentsByPostId = async (postId: string): Promise<Comment[]> => {
  return mockComments.filter(comment => comment.postId === postId);
};
