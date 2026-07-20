import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  role: text('role').default('user').notNull(), // 'admin' or 'user'
  createdAt: timestamp('created_at').defaultNow(),
});

export const uploadedImages = pgTable('uploaded_images', {
  id: serial('id').primaryKey(),
  imageUrl: text('image_url').notNull(),
  bucketName: text('bucket_name').notNull(),
  fileName: text('file_name').notNull(),
  uploadedByUid: text('uploaded_by_uid').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
