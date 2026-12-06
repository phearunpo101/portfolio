const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="mb-0">Built by Phearun Po &middot; &copy; {copyrightYear} All rights reserved.</p>
        <a href="#home" className="footer-top-link">
          Back to top <i className="bi bi-arrow-up-short"></i>
        </a>
      </div>
    </footer>
  )
}

export default Footer
