# Third-party assets

The following font and technology icons are stored locally and distributed with the static portfolio. Product names and logos remain the property of their respective owners.

## Geist Sans

- Source: [Vercel Geist Font](https://github.com/vercel/geist-font), npm package `geist@1.10.0`.
- File: `src/app/fonts/Geist-Variable.woff2` (`dist/fonts/geist-sans/Geist-Variable.woff2` in the package).
- License: [SIL Open Font License 1.1](Geist-OFL.txt).

## Devicon

- Source: [Devicon v2.18.0](https://github.com/devicons/devicon/tree/v2.18.0/icons), npm package `devicon@2.18.0`.
- License: [MIT](devicon-MIT.txt).
- All local technology icons except `stripe.svg`, `auth0.svg` and `chatgpt.svg` come from Devicon. The original SVG variants are used except for the variants and names listed below.

| Local icon            | Upstream icon                                          |
| --------------------- | ------------------------------------------------------ |
| `dotnet.svg`          | `dotnetcore/dotnetcore-original.svg`                   |
| `entityframework.svg` | `entityframeworkcore/entityframeworkcore-original.svg` |
| `mssql.svg`           | `microsoftsqlserver/microsoftsqlserver-plain.svg`      |
| `aws.svg`             | `amazonwebservices/amazonwebservices-original.svg`     |
| `gcp.svg`             | `googlecloud/googlecloud-original.svg`                 |
| `kubernetes.svg`      | `kubernetes/kubernetes-plain.svg`                      |
| `kafka.svg`           | `apachekafka/apachekafka-original.svg`                 |
| `claude-code.svg`     | `claudecode/claudecode-original.svg`                   |

AWS, Elasticsearch, Kibana, MySQL and .NET Core use small color adaptations to make their original shapes legible on the dark background. Express and Kafka are lightened by the site's CSS.

## Simple Icons

- Source: [Simple Icons](https://github.com/simple-icons/simple-icons), npm package `simple-icons@16.41.0`.
- Icons: `stripe.svg` and `auth0.svg`, using the original shapes and the portfolio's existing brand colors.
- License: [CC0 1.0](simple-icons-CC0.md) and [trademark disclaimer](simple-icons-disclaimer.md).

## SVG Logos

- Source: [SVG Logos by Gil Barbara](https://github.com/gilbarbara/logos), imported from `@iconify-json/logos@1.2.21` (`openai-icon`).
- Local file: `chatgpt.svg`, lightened by the site's CSS.
- License: [CC0 1.0](svg-logos-CC0.txt).
