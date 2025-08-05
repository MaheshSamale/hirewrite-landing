import React from 'react';

function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '1rem', background: '#f0f8ff' }}>
      <p>© {new Date().getFullYear()} Cover Letter Generator by Mahesh Samale</p>
    </footer>
  );
}

export default Footer;
