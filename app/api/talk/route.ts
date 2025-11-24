import { NextResponse } from 'next/server'
import OpenAI from 'openai';

const url = "https://dashscope.aliyuncs.com/compatible-mode/v1"

const openai = new OpenAI({
  apiKey: process.env.QWEN_AIP_KEY,
  baseURL: url,
});

export async function POST(request: Request) {
  const body = await request.json();
  const { message } = body;

  try {
    const stream = new ReadableStream({
      async start(controller) { 
        try {
          const completion = await openai.chat.completions.create({
            model: process.env.QWEN_MODEL_NAME || "qwen-flash",
            messages: [
              { role: "system", content: "You are a helpful assistant." },
              { role: "user", content: message }
            ],
            stream: true,
            stream_options: { include_usage: true }
          });

          for await (const chunk of completion) {
            if (chunk.choices && chunk.choices.length > 0) {
              const content = chunk.choices[0]?.delta?.content || "";
              if (content) {
                // 发送内容块
                controller.enqueue(
                  `data: ${JSON.stringify({ type: 'content', content })}\n\n`
                );
              }
            } else if (chunk.usage) {
              // 发送用量信息
              controller.enqueue(
                `data: ${JSON.stringify({ type: 'usage', usage: chunk.usage })}\n\n`
              );
            }
          }

          // 发送结束信号
          controller.enqueue(`data: ${JSON.stringify({ type: 'end' })}\n\n`);
          controller.close();

        } catch (error) {
          // 发送错误信息
          controller.enqueue(
            `data: ${JSON.stringify({ type: 'error', error: error})}\n\n`
          );
          controller.close();
        }
      }
    });

    // 返回 SSE 响应
    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });

  } catch (error) {
    console.error("Error generating content:", error);
    return NextResponse.json(
      { error: 'Failed to create stream' }, 
      { status: 500 }
    );
  }
}