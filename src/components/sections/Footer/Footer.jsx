import './Footer.css';

const Footer = () => {
  let curYear = new Date();
  return (
    <footer className="app-footer">
      <span className='copyright'>{`© 2013-${curYear.getFullYear()}`} <a href="https://etu.ru/" target='__blank' rel='noopener noreferrer'>СПбГЭТУ «ЛЭТИ»</a></span>
    </footer>
  );
};

export default Footer;