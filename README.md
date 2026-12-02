# English Quest AI — AI-powered web starter

## Deploy
1. Create a GitHub repository and upload this project folder.
2. Import the repository into Vercel.
3. In Vercel Project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your secret API key
   - optional `OPENAI_MODEL` = `gpt-4.1-mini` (default)
4. Deploy. Open the published URL and test the student profile, missions, chat and report generation.

Do NOT put the API key in `public/index.html`, or in a public repository. It belongs in Vercel's server-side environment variables only.

This is a prototype. The student XP and badges are held in page memory and do not persist across reloads; student names/transcripts are not stored in a database. Responses and report requests are sent to the server endpoint and then to the OpenAI API. Review privacy, age-consent and data handling requirements before use with students, particularly children.

## Local preview
Static front-end preview is possible, but AI chat requires a serverless deployment configured with the API key.
