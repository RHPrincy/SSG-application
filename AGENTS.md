# Architecture rules

- Apply new database schema and policy changes through the Lovable migration tool and retain its Drizzle migration files; this keeps the applied database and migration journal consistent.
- Keep regression checks for the public audit insert policy in its migration, evaluating the installed predicate without inserting leads; this verifies public access and validation boundaries without creating customer data.
- Keep blog article bodies in Markdown and metadata in a shared TypeScript catalogue consumed by the pages and sitemap; this avoids duplicated article URLs and requires no publishing database.