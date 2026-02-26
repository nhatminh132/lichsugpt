import { NextRequest } from 'next/server';
import { rateLimit, getClientIdentifier } from '@/app/lib/ratelimit';

export async function POST(req: NextRequest) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(req);
    const rateLimitResult = rateLimit(identifier);

    // Add rate limit headers
    const headers = {
      'X-RateLimit-Limit': rateLimitResult.limit.toString(),
      'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
      'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
    };

    if (!rateLimitResult.success) {
      // Cooldown violation
      if (rateLimitResult.cooldownRemaining) {
        return new Response(
          `Vui lòng đợi ${rateLimitResult.cooldownRemaining} giây trước khi gửi câu hỏi tiếp theo.`,
          {
            status: 429,
            headers: {
              ...headers,
              'Retry-After': rateLimitResult.retryAfter?.toString() || '10',
              'Content-Type': 'text/plain; charset=utf-8',
            },
          }
        );
      }
      
      // Rate limit exceeded
      return new Response(
        `Bạn đã vượt quá giới hạn 20 câu hỏi mỗi phút. Vui lòng thử lại sau ${rateLimitResult.retryAfter} giây.`,
        {
          status: 429,
          headers: {
            ...headers,
            'Retry-After': rateLimitResult.retryAfter?.toString() || '60',
            'Content-Type': 'text/plain; charset=utf-8',
          },
        }
      );
    }

    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return new Response('Invalid message', { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    const systemPrompt = process.env.SYSTEM_PROMPT;

    if (!apiKey) {
      return new Response(
        'Hệ thống đang gặp lỗi kết nối. Vui lòng thử lại sau.',
        { 
          status: 500,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }
      );
    }

    // Call Groq API with streaming
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        temperature: 0.2,
        stream: true,
        max_tokens: 1024,
        messages: [
          {
            role: 'system',
            content: systemPrompt || 'Bạn là trợ lý AI chuyên về luật quốc tế liên quan đến chủ quyền biển đảo. Hãy trả lời các câu hỏi một cách chính xác, súc tích và mang tính giáo dục.'
          },
          {
            role: 'user',
            content: message
          }
        ]
      }),
      signal: req.signal,
    });

    if (!response.ok) {
      return new Response(
        'Hệ thống đang gặp lỗi kết nối. Vui lòng thử lại sau.',
        { 
          status: 500,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }
      );
    }

    // Create a TransformStream to parse SSE and forward only the text content
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const transformStream = new TransformStream({
      async transform(chunk, controller) {
        const text = decoder.decode(chunk);
        const lines = text.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              continue;
            }
            
            try {
              const json = JSON.parse(data);
              const content = json.choices?.[0]?.delta?.content;
              
              if (content) {
                controller.enqueue(encoder.encode(content));
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    });

    // Pipe the response through the transform stream
    const stream = response.body?.pipeThrough(transformStream);

    return new Response(stream, {
      headers: {
        ...headers,
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });

  } catch (error: any) {
    // Handle abort or timeout
    if (error.name === 'AbortError') {
      return new Response('Request aborted', { status: 499 });
    }
    
    return new Response(
      'Hệ thống đang gặp lỗi kết nối. Vui lòng thử lại sau.',
      { 
        status: 500,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      }
    );
  }
}
