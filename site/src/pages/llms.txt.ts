import type { APIRoute } from 'astro'
import { stack } from '../skills'

export const GET: APIRoute = ({ site }) => new Response(
  `# Sukumaar

> Software engineer focused on systems, distributed and parallel computing, high-performance backends, and cloud-native infrastructure.

Sukumaar has been coding for about 15 years, including around 12 years professionally. He works in Scala, Python, and Go (Golang) across the Hadoop and Spark ecosystems. His experience includes streaming and batch data platforms, ETL pipelines, warehouse modernization, data migration, and cloud infrastructure across AWS, GCP, and Azure.

## Profile

- [Resume](${new URL('/', site).href}): About, skills, systems experience, open-source contributions, and projects.
- [GitHub](https://github.com/sukumaar): Public developer profile.

## Skills

${stack.map(({ title, skills }) => `- ${title}: ${skills.join(', ')}.`).join('\n')}

## Open-source work

- [Terraform AWS Provider contributions](https://github.com/hashicorp/terraform-provider-aws/pulls?q=is%3Apr+is%3Amerged+author%3Asukumaar): Merged contributions to HashiCorp's Terraform AWS Provider.
- [Yapp](https://yapp.sukumaar.com/): Sukumaar's open-source project.
`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
)
