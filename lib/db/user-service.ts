import { withDB, sql } from './db-init';

// 用户操作
export async function createUser(userId: string) {
    return await withDB(async () => {
        const result = await sql`
        INSERT INTO users (user_id)
        VALUES (${userId})
        RETURNING user_id
    `;
        return result.rows[0];
    });
}

export async function getUser(userId: string) {
    return await withDB(async () => {
        const result = await sql`
      SELECT user_id, password 
      FROM users 
      WHERE user_id = ${userId}
    `;
        return result.rows[0] || null;
    });
}

// 对话操作
export async function createConversation(userId: string, content = '') {
    return await withDB(async () => {
        const result = await sql`
      INSERT INTO conversations (user_id, content)
      VALUES (${userId}, ${content})
      RETURNING conversation_id, user_id, content
    `;

        return result.rows[0];
    });
}

export async function getUserConversations(userId: string) {
    return await withDB(async () => {
        const result = await sql`
      SELECT conversation_id, user_id, content
      FROM conversations 
      WHERE user_id = ${userId}
    `;

        return result.rows;
    });
}

export async function updateConversation(conversationId: string, content: string) {
    return await withDB(async () => {
        const result = await sql`
      UPDATE conversations 
      SET content = ${content}
      WHERE conversation_id = ${conversationId}
      RETURNING conversation_id, user_id, content
    `;

        return result.rows[0];
    });
}