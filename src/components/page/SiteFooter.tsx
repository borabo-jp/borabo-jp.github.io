import { Link } from 'react-router'
import { site } from '@/content/site'
import './site-footer.css'

/** One quiet line under every page: the owner, and the two legal pages nothing else links to. */
export function SiteFooter() {
  return (
    <footer className="site-foot">
      <p>
        {site.name} · {site.role}
      </p>
      <nav aria-label="Legal">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
      </nav>
      <p className="site-foot__notice">
        Required Notice: Copyright (c) 2026 BrewedOps (
        <a href="https://github.com/brewed-ops/portfoliov2-template" target="_blank" rel="noopener noreferrer">
          github.com/brewed-ops/portfoliov2-template
        </a>
        ) ·{' '}
        <a href="https://github.com/brewed-ops/portfoliov2-template/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">
          Licence
        </a>
      </p>
    </footer>
  )
}
