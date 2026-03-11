export async function GET() {
  const body = `
🚀 CTYOLO Deployment Protocol Activated

Skipping tests...
Skipping review...
Skipping staging...

Deploying directly to production.

Good luck.

— ctyolo.com
`;

  return new Response(body.trimStart(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
