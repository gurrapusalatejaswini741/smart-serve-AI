export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-5 w-5 rounded-md bg-gradient-primary" />
          <span>SmartServe.ai · routing intelligence for the AI era</span>
        </div>
        <div className="mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} SmartServe Labs
        </div>
      </div>
    </footer>
  );
}
