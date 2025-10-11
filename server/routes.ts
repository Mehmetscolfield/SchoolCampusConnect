import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketServer } from "socket.io";
import { storage } from "./storage";
import { setupAuth, requireAuth, requireRole } from "./auth";
import { moderateContent } from "./moderation";
import { insertPostSchema, insertCommentSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
      credentials: true
    }
  });

  // Setup authentication
  setupAuth(app);

  // ============ POST ROUTES ============
  
  // Create a new post
  app.post("/api/posts", requireAuth, async (req, res) => {
    try {
      const validated = insertPostSchema.parse(req.body);
      const user = req.user!;
      
      // Check if user role allows auto-approval
      const autoApproveRoles = ['teacher', 'moderator', 'admin'];
      const shouldAutoApprove = autoApproveRoles.includes(user.role);
      
      // Moderate content with AI
      const moderationResult = await moderateContent(validated.content);
      
      let status = 'pending';
      let aiModerationResult = JSON.stringify(moderationResult);
      
      if (moderationResult.flagged) {
        status = 'flagged';
      } else if (shouldAutoApprove) {
        status = 'approved';
      }
      
      const post = await storage.createPost({
        ...validated,
        authorId: user.id,
        status,
      });
      
      // Update post with AI moderation result
      await storage.updatePost(post.id, { aiModerationResult });
      
      // Award merit points for auto-approved posts
      if (status === 'approved') {
        await storage.createMeritEvent({
          userId: user.id,
          type: 'post_approved',
          points: 5,
          referenceId: post.id,
        });
        
        // Create notification
        await storage.createNotification({
          userId: user.id,
          type: 'approved',
          title: 'Post Approved',
          description: `Your post "${post.title}" has been published`,
          referenceId: post.id,
        });
      }
      
      res.json(post);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Get posts (with filters)
  app.get("/api/posts", requireAuth, async (req, res) => {
    try {
      const { status, category, authorId } = req.query;
      const posts = await storage.getPosts({
        status: status as string,
        category: category as string,
        authorId: authorId as string,
      });
      
      // Get author details for each post
      const postsWithAuthors = await Promise.all(posts.map(async (post) => {
        const author = await storage.getUser(post.authorId);
        return {
          ...post,
          author: author ? {
            name: author.name,
            role: author.role,
            meritPoints: author.meritPoints,
          } : null,
        };
      }));
      
      res.json(postsWithAuthors);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get single post
  app.get("/api/posts/:id", requireAuth, async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      const author = await storage.getUser(post.authorId);
      const comments = await storage.getCommentsByPostId(post.id);
      
      res.json({
        ...post,
        author: author ? {
          name: author.name,
          role: author.role,
          meritPoints: author.meritPoints,
        } : null,
        comments,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Approve a post (moderators/admins only)
  app.patch("/api/posts/:id/approve", requireRole('moderator', 'admin'), async (req, res) => {
    try {
      const { notes } = req.body;
      const post = await storage.getPost(req.params.id);
      
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      const updatedPost = await storage.updatePost(post.id, {
        status: 'approved',
        moderatedBy: req.user!.id,
        moderationNotes: notes || null,
      });
      
      // Award merit to post author
      await storage.createMeritEvent({
        userId: post.authorId,
        type: 'post_approved',
        points: 5,
        referenceId: post.id,
      });
      
      // Notify author
      await storage.createNotification({
        userId: post.authorId,
        type: 'approved',
        title: 'Post Approved',
        description: `Your post "${post.title}" has been approved`,
        referenceId: post.id,
      });
      
      res.json(updatedPost);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Reject a post (moderators/admins only)
  app.patch("/api/posts/:id/reject", requireRole('moderator', 'admin'), async (req, res) => {
    try {
      const { notes } = req.body;
      const post = await storage.getPost(req.params.id);
      
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      const updatedPost = await storage.updatePost(post.id, {
        status: 'rejected',
        moderatedBy: req.user!.id,
        moderationNotes: notes || null,
      });
      
      // Notify author
      await storage.createNotification({
        userId: post.authorId,
        type: 'approved',
        title: 'Post Rejected',
        description: `Your post "${post.title}" was not approved`,
        referenceId: post.id,
      });
      
      res.json(updatedPost);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Upvote a post
  app.post("/api/posts/:id/upvote", requireAuth, async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      const hasUpvoted = await storage.hasUserUpvoted(req.user!.id, post.id, 'post');
      if (hasUpvoted) {
        return res.status(400).json({ message: "Already upvoted" });
      }
      
      await storage.upvotePost(post.id, req.user!.id);
      
      // Award merit to post author
      await storage.createMeritEvent({
        userId: post.authorId,
        type: 'upvote_received',
        points: 1,
        referenceId: post.id,
      });
      
      // Notify post author
      await storage.createNotification({
        userId: post.authorId,
        type: 'upvote',
        title: 'Post Upvoted',
        description: `${req.user!.name} upvoted your post`,
        referenceId: post.id,
      });
      
      res.json({ message: "Upvoted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ COMMENT ROUTES ============
  
  // Create a comment
  app.post("/api/comments", requireAuth, async (req, res) => {
    try {
      const validated = insertCommentSchema.parse(req.body);
      const comment = await storage.createComment({
        ...validated,
        authorId: req.user!.id,
      });
      
      // Get post to notify author
      const post = await storage.getPost(validated.postId);
      if (post && post.authorId !== req.user!.id) {
        await storage.createNotification({
          userId: post.authorId,
          type: 'comment',
          title: 'New Comment',
          description: `${req.user!.name} commented on your post`,
          referenceId: comment.id,
        });
      }
      
      res.json(comment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Mark comment as solution
  app.patch("/api/comments/:id/mark-solution", requireAuth, async (req, res) => {
    try {
      const comment = await storage.updateComment(req.params.id, { isSolution: true });
      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }
      
      // Award merit to comment author
      await storage.createMeritEvent({
        userId: comment.authorId,
        type: 'solution_marked',
        points: 20,
        referenceId: comment.id,
      });
      
      // Notify comment author
      await storage.createNotification({
        userId: comment.authorId,
        type: 'merit',
        title: 'Solution Marked!',
        description: 'Your answer was marked as a solution. +20 points!',
        referenceId: comment.id,
      });
      
      res.json(comment);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ MERIT & REWARDS ROUTES ============
  
  // Get user's merit history
  app.get("/api/merits/user/:userId", requireAuth, async (req, res) => {
    try {
      const events = await storage.getMeritEventsByUserId(req.params.userId);
      res.json(events);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Award merit manually (admins only)
  app.post("/api/merits/award", requireRole('admin'), async (req, res) => {
    try {
      const { userId, points, type, referenceId } = req.body;
      const event = await storage.createMeritEvent({
        userId,
        type: type || 'manual_award',
        points,
        referenceId: referenceId || null,
      });
      
      await storage.createNotification({
        userId,
        type: 'merit',
        title: 'Merit Points Awarded',
        description: `You received ${points} merit points!`,
        referenceId: null,
      });
      
      res.json(event);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Get all rewards
  app.get("/api/rewards", requireAuth, async (req, res) => {
    try {
      const rewards = await storage.getAllRewards();
      res.json(rewards);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Redeem a reward
  app.post("/api/rewards/:id/redeem", requireAuth, async (req, res) => {
    try {
      const reward = await storage.getAllRewards().then(r => r.find(rw => rw.id === req.params.id));
      if (!reward) {
        return res.status(404).json({ message: "Reward not found" });
      }
      
      const user = await storage.getUser(req.user!.id);
      if (!user || user.meritPoints < reward.costPoints) {
        return res.status(400).json({ message: "Not enough merit points" });
      }
      
      await storage.redeemReward(req.user!.id, reward.id);
      
      await storage.createNotification({
        userId: req.user!.id,
        type: 'merit',
        title: 'Reward Redeemed',
        description: `You redeemed "${reward.title}"`,
        referenceId: reward.id,
      });
      
      res.json({ message: "Reward redeemed successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ NOTIFICATION ROUTES ============
  
  // Get user notifications
  app.get("/api/notifications", requireAuth, async (req, res) => {
    try {
      const notifications = await storage.getUserNotifications(req.user!.id);
      res.json(notifications);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Mark notification as read
  app.patch("/api/notifications/:id/read", requireAuth, async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ message: "Marked as read" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ USER ROUTES ============
  
  // Get user profile
  app.get("/api/users/:id", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      const badges = await storage.getUserBadges(user.id);
      
      res.json({
        ...userWithoutPassword,
        badges,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update user role (admins only)
  app.patch("/api/users/:id/role", requireRole('admin'), async (req, res) => {
    try {
      const { role } = req.body;
      const user = await storage.updateUser(req.params.id, { role });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ LEADERBOARD ROUTES ============
  
  app.get("/api/leaderboards/:period", requireAuth, async (req, res) => {
    try {
      const users = await Promise.all(
        Array.from(Array(10).keys()).map(i => storage.getUser(`user-${i}`))
      );
      
      // Get all users and sort by merit points
      const allUsers: any[] = [];
      for (const [_, user] of (storage as any).users) {
        allUsers.push(user);
      }
      
      const sortedUsers = allUsers
        .sort((a, b) => b.meritPoints - a.meritPoints)
        .slice(0, 10)
        .map((user, index) => ({
          rank: index + 1,
          name: user.name,
          category: "Overall",
          points: user.meritPoints,
        }));
      
      res.json(sortedUsers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ SEED DATA (Development only) ============
  
  app.post("/api/seed", async (req, res) => {
    try {
      // Create test users with different roles
      const studentUser = await storage.createUser({
        name: "Sarah Chen",
        email: "sarah@galaxy.edu",
        password: "password123",
        role: "student",
        meritPoints: 245,
        rank: "Silver Scholar",
        currentStreak: 5,
        longestStreak: 12,
      });

      const teacherUser = await storage.createUser({
        name: "Dr. Martinez",
        email: "martinez@galaxy.edu",
        password: "password123",
        role: "teacher",
        meritPoints: 1200,
        rank: "Platinum Scholar",
        currentStreak: 30,
        longestStreak: 45,
      });

      const moderatorUser = await storage.createUser({
        name: "Alex Kumar",
        email: "alex@galaxy.edu",
        password: "password123",
        role: "moderator",
        meritPoints: 850,
        rank: "Gold Scholar",
        currentStreak: 15,
        longestStreak: 20,
      });

      // Create some test posts
      await storage.createPost({
        title: "How to prepare for the upcoming physics exam?",
        content: "I'm struggling with electromagnetic induction and need some study tips. Has anyone found good resources or practice problems?",
        authorId: studentUser.id,
        category: "Study Corner",
        status: "approved",
        tags: ["Physics", "Exams", "Study Tips"],
        upvotes: 12,
      });

      await storage.createPost({
        title: "Best resources for calculus derivatives",
        content: "Can anyone recommend good video tutorials or websites for learning calculus derivatives?",
        authorId: studentUser.id,
        category: "Study Corner",
        status: "pending",
        tags: ["Math", "Calculus", "Resources"],
        upvotes: 0,
      });

      await storage.createPost({
        title: "Chemistry lab safety reminders for tomorrow",
        content: "Quick reminder for tomorrow's chemistry lab: bring your safety goggles and review the procedure beforehand.",
        authorId: teacherUser.id,
        category: "Study Corner",
        status: "approved",
        tags: ["Chemistry", "Lab", "Safety"],
        upvotes: 25,
      });

      res.json({ 
        message: "Seed data created successfully",
        users: [studentUser, teacherUser, moderatorUser],
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ SOCKET.IO CHAT ============
  
  io.on('connection', (socket: any) => {
    console.log('User connected:', socket.id);
    
    socket.on('join-channel', (channelId: string) => {
      socket.join(channelId);
      console.log(`User joined channel: ${channelId}`);
    });
    
    socket.on('send-message', async (data: { channelId: string; content: string; authorId: string }) => {
      try {
        const message = await storage.createChatMessage({
          channelId: data.channelId,
          authorId: data.authorId,
          content: data.content,
        });
        
        const author = await storage.getUser(data.authorId);
        
        io.to(data.channelId).emit('new-message', {
          ...message,
          author: author ? { name: author.name, role: author.role } : null,
        });
      } catch (error) {
        console.error('Chat error:', error);
      }
    });
    
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  return httpServer;
}
