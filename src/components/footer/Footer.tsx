import style from './footer.module.scss';
import { Robot } from '../font/fonts';
import Link from 'next/link';
import { Clover } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className={`${style.footer} ${Robot.className}`}>
      <div className={style.inner}>
        <div className={style.brand}>
          <span className={style.mark} aria-hidden="true">
            <Clover size={28} strokeWidth={1.7} />
          </span>
          <div>
            <p className={style.name}>Ireland WebApp</p>
            <p className={style.note}>A personal love letter to the Emerald Isle.</p>
          </div>
        </div>

        <nav className={style.links} aria-label="Footer">
          <Link href="https://github.com/Mihuil121/Ireland_WebApp" target="_blank">
            GitHub
          </Link>
          <Link href="https://nextjs.org/docs" target="_blank">
            Next.js
          </Link>
          <a href="#top">Back to top</a>
        </nav>
      </div>
      <p className={style.copy}>Sláinte! · {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
