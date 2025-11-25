import { sql } from '@vercel/postgres';

export async function loadSchema() {
    try {
        console.log('🔄 开始加载数据库表结构...');

        // 创建 users 表
        try {
            await sql`
        CREATE TABLE IF NOT EXISTS users (
          user_id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()
        )
      `;
            console.log('✅ Users 表创建完成');
        } catch (error) {
            console.log('Users 表可能已存在:', error);
        }

        // 创建 conversations 表
        try {
            await sql`
        CREATE TABLE IF NOT EXISTS conversations (
          conversation_id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id VARCHAR(36) NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
          content TEXT
        )
          
      `;
            console.log('✅ Conversations 表创建完成');
        } catch (error) {
            console.log('Conversations 表可能已存在:', error);
        }

        console.log('✅ 数据库表结构加载完成');
    } catch (error) {
        console.error('❌ 加载数据库表结构失败:', error);
        throw error;
    }
}