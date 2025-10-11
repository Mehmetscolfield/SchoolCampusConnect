import {
  type User,
  type InsertUser,
  type Post,
  type InsertPost,
  type Comment,
  type InsertComment,
  type MeritEvent,
  type InsertMeritEvent,
  type Badge,
  type InsertBadge,
  type Reward,
  type InsertReward,
  type Notification,
  type InsertNotification,
  type ChatMessage,
  type InsertChatMessage,
  type Upvote,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  updateUserMeritPoints(userId: string, points: number): Promise<void>;
  updateUserStreak(userId: string, currentStreak: number, longestStreak: number): Promise<void>;
  
  // Post operations
  createPost(post: InsertPost): Promise<Post>;
  getPost(id: string): Promise<Post | undefined>;
  getPosts(filters?: { status?: string; category?: string; authorId?: string }): Promise<Post[]>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined>;
  deletePost(id: string): Promise<void>;
  upvotePost(postId: string, userId: string): Promise<void>;
  
  // Comment operations
  createComment(comment: InsertComment): Promise<Comment>;
  getCommentsByPostId(postId: string): Promise<Comment[]>;
  updateComment(id: string, updates: Partial<Comment>): Promise<Comment | undefined>;
  markCommentAsSolution(commentId: string): Promise<void>;
  upvoteComment(commentId: string, userId: string): Promise<void>;
  
  // Merit operations
  createMeritEvent(event: InsertMeritEvent): Promise<MeritEvent>;
  getMeritEventsByUserId(userId: string): Promise<MeritEvent[]>;
  
  // Badge operations
  getAllBadges(): Promise<Badge[]>;
  getUserBadges(userId: string): Promise<Badge[]>;
  awardBadge(userId: string, badgeId: string): Promise<void>;
  
  // Reward operations
  getAllRewards(): Promise<Reward[]>;
  redeemReward(userId: string, rewardId: string): Promise<void>;
  getUserRedemptions(userId: string): Promise<any[]>;
  
  // Notification operations
  createNotification(notification: InsertNotification): Promise<Notification>;
  getUserNotifications(userId: string): Promise<Notification[]>;
  markNotificationAsRead(id: string): Promise<void>;
  
  // Chat operations
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChannelMessages(channelId: string, limit?: number): Promise<ChatMessage[]>;
  
  // Upvote operations
  hasUserUpvoted(userId: string, targetId: string, targetType: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private posts: Map<string, Post>;
  private comments: Map<string, Comment>;
  private meritEvents: Map<string, MeritEvent>;
  private badges: Map<string, Badge>;
  private userBadges: Map<string, { userId: string; badgeId: string; earnedAt: Date }>;
  private rewards: Map<string, Reward>;
  private rewardRedemptions: Map<string, any>;
  private notifications: Map<string, Notification>;
  private chatMessages: Map<string, ChatMessage>;
  private upvotes: Map<string, Upvote>;

  constructor() {
    this.users = new Map();
    this.posts = new Map();
    this.comments = new Map();
    this.meritEvents = new Map();
    this.badges = new Map();
    this.userBadges = new Map();
    this.rewards = new Map();
    this.rewardRedemptions = new Map();
    this.notifications = new Map();
    this.chatMessages = new Map();
    this.upvotes = new Map();
    
    this.seedInitialData();
  }

  private seedInitialData() {
    // Seed some initial badges
    const badges: InsertBadge[] = [
      { name: "Streak Master", description: "7 day login streak", icon: "Flame", criteria: "7_day_streak" },
      { name: "Top Contributor", description: "50 approved posts", icon: "Award", criteria: "50_approved_posts" },
      { name: "Helpful Hero", description: "25 solutions marked", icon: "Users", criteria: "25_solutions" },
      { name: "Quick Responder", description: "First to answer 10 times", icon: "Zap", criteria: "10_first_answers" },
    ];
    
    badges.forEach(badge => {
      const id = randomUUID();
      this.badges.set(id, { ...badge, id });
    });

    // Seed some initial rewards
    const rewards: InsertReward[] = [
      { title: "Custom Profile Banner", description: "Unlock the ability to set a custom banner", costPoints: 200, type: "digital", available: true },
      { title: "Purple Name Color", description: "Stand out with a special purple color", costPoints: 150, type: "digital", available: true },
      { title: "School Merchandise Voucher", description: "$10 voucher for school store", costPoints: 500, type: "real", available: true },
      { title: "Skip Homework Pass", description: "One-time pass to skip homework", costPoints: 800, type: "real", available: true },
      { title: "Priority Seat at Events", description: "Priority seating for one semester", costPoints: 1000, type: "real", available: false },
      { title: "Lunch with Principal", description: "Have lunch with the principal", costPoints: 1500, type: "real", available: true },
    ];
    
    rewards.forEach(reward => {
      const id = randomUUID();
      this.rewards.set(id, { ...reward, id, available: reward.available ?? true });
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role ?? "student",
      meritPoints: 0,
      rank: "Newcomer",
      bio: null,
      avatarUrl: null,
      currentStreak: 0,
      longestStreak: 0,
      lastLoginDate: null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserMeritPoints(userId: string, points: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.meritPoints += points;
      
      // Update rank based on merit points
      if (user.meritPoints >= 1000) user.rank = "Platinum Scholar";
      else if (user.meritPoints >= 500) user.rank = "Gold Scholar";
      else if (user.meritPoints >= 250) user.rank = "Silver Scholar";
      else if (user.meritPoints >= 100) user.rank = "Bronze Scholar";
      
      this.users.set(userId, user);
    }
  }

  async updateUserStreak(userId: string, currentStreak: number, longestStreak: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.currentStreak = currentStreak;
      user.longestStreak = Math.max(longestStreak, currentStreak);
      user.lastLoginDate = new Date().toISOString().split('T')[0];
      this.users.set(userId, user);
    }
  }

  // Post operations
  async createPost(insertPost: InsertPost): Promise<Post> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      status: insertPost.status ?? "pending",
      tags: insertPost.tags ?? [],
      upvotes: 0,
      moderatedBy: null,
      moderationNotes: null,
      aiModerationResult: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.posts.set(id, post);
    return post;
  }

  async getPost(id: string): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async getPosts(filters?: { status?: string; category?: string; authorId?: string }): Promise<Post[]> {
    let posts = Array.from(this.posts.values());
    
    if (filters?.status) {
      posts = posts.filter(p => p.status === filters.status);
    }
    if (filters?.category) {
      posts = posts.filter(p => p.category === filters.category);
    }
    if (filters?.authorId) {
      posts = posts.filter(p => p.authorId === filters.authorId);
    }
    
    return posts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;
    
    const updatedPost = { ...post, ...updates, updatedAt: new Date() };
    this.posts.set(id, updatedPost);
    return updatedPost;
  }

  async deletePost(id: string): Promise<void> {
    this.posts.delete(id);
  }

  async upvotePost(postId: string, userId: string): Promise<void> {
    const post = this.posts.get(postId);
    if (post && !await this.hasUserUpvoted(userId, postId, 'post')) {
      post.upvotes++;
      this.posts.set(postId, post);
      
      const upvoteId = randomUUID();
      this.upvotes.set(upvoteId, {
        id: upvoteId,
        userId,
        targetId: postId,
        targetType: 'post',
        createdAt: new Date(),
      });
    }
  }

  // Comment operations
  async createComment(insertComment: InsertComment): Promise<Comment> {
    const id = randomUUID();
    const comment: Comment = {
      ...insertComment,
      id,
      upvotes: 0,
      isSolution: false,
      createdAt: new Date(),
    };
    this.comments.set(id, comment);
    return comment;
  }

  async getCommentsByPostId(postId: string): Promise<Comment[]> {
    return Array.from(this.comments.values())
      .filter(c => c.postId === postId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async updateComment(id: string, updates: Partial<Comment>): Promise<Comment | undefined> {
    const comment = this.comments.get(id);
    if (!comment) return undefined;
    
    const updatedComment = { ...comment, ...updates };
    this.comments.set(id, updatedComment);
    return updatedComment;
  }

  async markCommentAsSolution(commentId: string): Promise<void> {
    const comment = this.comments.get(commentId);
    if (comment) {
      comment.isSolution = true;
      this.comments.set(commentId, comment);
    }
  }

  async upvoteComment(commentId: string, userId: string): Promise<void> {
    const comment = this.comments.get(commentId);
    if (comment && !await this.hasUserUpvoted(userId, commentId, 'comment')) {
      comment.upvotes++;
      this.comments.set(commentId, comment);
      
      const upvoteId = randomUUID();
      this.upvotes.set(upvoteId, {
        id: upvoteId,
        userId,
        targetId: commentId,
        targetType: 'comment',
        createdAt: new Date(),
      });
    }
  }

  // Merit operations
  async createMeritEvent(insertEvent: InsertMeritEvent): Promise<MeritEvent> {
    const id = randomUUID();
    const event: MeritEvent = {
      ...insertEvent,
      id,
      referenceId: insertEvent.referenceId ?? null,
      createdAt: new Date(),
    };
    this.meritEvents.set(id, event);
    
    // Update user merit points
    await this.updateUserMeritPoints(event.userId, event.points);
    
    return event;
  }

  async getMeritEventsByUserId(userId: string): Promise<MeritEvent[]> {
    return Array.from(this.meritEvents.values())
      .filter(e => e.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Badge operations
  async getAllBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }

  async getUserBadges(userId: string): Promise<Badge[]> {
    const userBadgeIds = Array.from(this.userBadges.values())
      .filter(ub => ub.userId === userId)
      .map(ub => ub.badgeId);
    
    return Array.from(this.badges.values())
      .filter(b => userBadgeIds.includes(b.id));
  }

  async awardBadge(userId: string, badgeId: string): Promise<void> {
    const id = randomUUID();
    this.userBadges.set(id, {
      userId,
      badgeId,
      earnedAt: new Date(),
    });
  }

  // Reward operations
  async getAllRewards(): Promise<Reward[]> {
    return Array.from(this.rewards.values());
  }

  async redeemReward(userId: string, rewardId: string): Promise<void> {
    const reward = this.rewards.get(rewardId);
    const user = this.users.get(userId);
    
    if (reward && user && user.meritPoints >= reward.costPoints) {
      user.meritPoints -= reward.costPoints;
      this.users.set(userId, user);
      
      const id = randomUUID();
      this.rewardRedemptions.set(id, {
        id,
        userId,
        rewardId,
        status: 'pending',
        redeemedAt: new Date(),
      });
    }
  }

  async getUserRedemptions(userId: string): Promise<any[]> {
    return Array.from(this.rewardRedemptions.values())
      .filter(r => r.userId === userId);
  }

  // Notification operations
  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = {
      ...insertNotification,
      id,
      referenceId: insertNotification.referenceId ?? null,
      read: false,
      createdAt: new Date(),
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async getUserNotifications(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(n => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notification = this.notifications.get(id);
    if (notification) {
      notification.read = true;
      this.notifications.set(id, notification);
    }
  }

  // Chat operations
  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChannelMessages(channelId: string, limit: number = 50): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(m => m.channelId === channelId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
      .slice(-limit);
  }

  // Upvote operations
  async hasUserUpvoted(userId: string, targetId: string, targetType: string): Promise<boolean> {
    return Array.from(this.upvotes.values())
      .some(u => u.userId === userId && u.targetId === targetId && u.targetType === targetType);
  }
}

export const storage = new MemStorage();
