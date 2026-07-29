import { readFileSync } from "node:fs";
import { join } from "node:path";

export default function Home() {
  const kioskHtml = readFileSync(join(process.cwd(), "index.html"), "utf8");

  return (
    <main className="kiosk-sites-shell">
      <iframe
        className="kiosk-sites-frame"
        title="Bershka kiosk portfolio prototype"
        srcDoc={kioskHtml}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </main>
  );
}
