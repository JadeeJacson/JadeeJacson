import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const root = "https://raw.githubusercontent.com/JadeeJacson/JadeeJacson/";

export function pinQuest(markdown, revision) {
  if (!/^[a-f0-9]{40}$/.test(revision)) throw Error("Expected a commit SHA");
  for (const ext of ["gif", "png"]) {
    const pattern = /((?:src|srcset)=")([^"]*)"/g;
    let found = 0;
    markdown = markdown.replace(pattern, (match, prefix, url) => {
      const file = "assets/quest." + ext;
      if (url !== file && !(url.startsWith(root) && url.endsWith("/" + file)))
        return match;
      found++;
      return prefix + root + revision + "/" + file + '"';
    });
    if (found !== 1) throw Error("Expected one quest." + ext + " reference");
  }
  return markdown;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const revision = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  const files = ["README.md", "README.en.md"].map((path) => [
    path,
    pinQuest(readFileSync(path, "utf8"), revision),
  ]);
  for (const [path, markdown] of files) writeFileSync(path, markdown);
}
