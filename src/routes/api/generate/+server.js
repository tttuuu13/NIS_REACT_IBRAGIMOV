import { json } from '@sveltejs/kit';
import { MISTRAL_API_KEY } from '$env/static/private';

export async function POST({ request }) {
  if (!MISTRAL_API_KEY) {
    return json({ error: 'MISTRAL_API_KEY is not set. Add it to your .env file.' }, { status: 500 });
  }

  const { answers, questions } = await request.json();

  const conversationContext = questions
    .map((q, i) => `Q: ${q}\nA: ${answers[i] || 'Not provided'}`)
    .join('\n\n');

  const prompt = `You are an expert resume writer and career coach. Based on the following interview-style answers, craft a comprehensive, polished professional resume. Return ONLY valid JSON — no markdown, no code blocks, no preamble.

Interview Answers:
${conversationContext}

Return a JSON object with this exact structure:
{
  "name": "Full Name",
  "title": "Professional Title / Headline",
  "contact": {
    "email": "email@example.com",
    "phone": "+1 234 567 8900",
    "location": "City, Country",
    "linkedin": "linkedin.com/in/username",
    "website": "optional personal site"
  },
  "summary": "2-3 sentence compelling professional summary using active voice",
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "period": "Jan 2020 – Present",
      "location": "City, Country",
      "achievements": [
        "Led X initiative resulting in Y% improvement",
        "Built and managed a team of N engineers",
        "Delivered Z project on time and under budget"
      ]
    }
  ],
  "education": [
    {
      "institution": "University Name",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "year": "2018",
      "gpa": "3.8/4.0"
    }
  ],
  "skills": {
    "technical": ["Skill1", "Skill2", "Skill3"],
    "soft": ["Leadership", "Communication"],
    "languages": ["English (Native)", "Spanish (Conversational)"]
  },
  "certifications": [
    {
      "name": "AWS Solutions Architect",
      "issuer": "Amazon Web Services",
      "year": "2023"
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "description": "One sentence description of the project and its impact",
      "tech": ["React", "Node.js", "PostgreSQL"]
    }
  ]
}

Guidelines:
- Use strong action verbs (Led, Built, Delivered, Optimized, Architected)
- Quantify achievements wherever possible based on context clues
- If the person did not provide specific details, infer reasonable professional details
- Keep achievements concise but impactful (max 15 words each)
- Make the summary compelling and specific to their background`;

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mistral-large-latest',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.65,
        max_tokens: 3500,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const msg = errData?.message || errData?.error?.message || `Mistral API error (${response.status})`;
      return json({ error: msg }, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return json({ error: 'No content returned from Mistral API.' }, { status: 500 });
    }

    let resume;
    try {
      resume = JSON.parse(content);
    } catch {
      const match = content.match(/\{[\s\S]*\}/);
      if (match) {
        resume = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse resume JSON from AI response.');
      }
    }

    return json({ resume });
  } catch (err) {
    console.error('Resume generation error:', err);
    return json({ error: err.message || 'Failed to generate resume.' }, { status: 500 });
  }
}
