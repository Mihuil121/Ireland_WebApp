'use client';
import style from './blokStyle.module.scss';
import { Robot } from '../font/fonts';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIsScrolled, setActiveSection } from '../../Store/Counter/counterSlice';
import { RootState } from '../../Store/store';
import { blockSerch, type IBlockSerch } from './serch';

const SerchMenu: React.FC = () => {
  const dispatch = useDispatch();
  const isScrolled = useSelector((state: RootState) => state.counter.isScrolled);
  const activeSection = useSelector((state: RootState) => state.counter.activeSection);

  useEffect(() => {
    const handleScroll = () => dispatch(setIsScrolled(window.scrollY > 50));
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const handleClick = (blok: IBlockSerch) => {
    dispatch(setActiveSection(blok.section));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={Robot.className}>
      <nav
        className={`${style.articleMenu} ${isScrolled ? style.scrolled : ''}`}
        aria-label="Main menu"
      >
        {blockSerch.map((blok: IBlockSerch) => {
          const isActive = activeSection === blok.section;
          return (
            <div
              key={blok.name}
              className={`${style.item} ${isActive ? style.active : ''}`}
            >
              <button
                type="button"
                onClick={() => handleClick(blok)}
                aria-current={isActive ? 'page' : undefined}
              >
                {blok.name}
              </button>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default SerchMenu;
