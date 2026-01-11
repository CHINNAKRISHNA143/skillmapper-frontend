import "../styles/footer.css";

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        © {new Date().getFullYear()} JobMapper · Built for Learning & Careers
      </p>
    </footer>
  );
}

export default Footer;
