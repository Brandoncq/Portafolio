export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Davis Ccoica, Tacna, Peru</p>
        <p className="font-medium text-soft">Proud grandson of farmers</p>
      </div>
    </footer>
  );
}
