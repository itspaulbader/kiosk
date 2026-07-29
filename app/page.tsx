export default function Home() {
  return (
    <main className="kiosk-sites-shell">
      <iframe
        className="kiosk-sites-frame"
        title="Bershka kiosk portfolio prototype"
        src="/kiosk.html"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </main>
  );
}
