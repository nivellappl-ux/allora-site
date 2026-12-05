// Custom (non data-*) attributes used by the source site's scripts, kept verbatim in the
// generated markup so the runtime can select them: [quiz="block"], [data="query-text"], ...
import "react";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- must match React's generic signature
  interface HTMLAttributes<T> {
    quiz?: string;
    score?: string;
    data?: string;
  }
}
