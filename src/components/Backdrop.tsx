import Image from 'next/image';
import style from './backdrop.module.scss';
import background from '../image/ireland.jpg';

const Backdrop: React.FC = () => {
  return (
    <div className={style.backdrop} aria-hidden="true">
      <Image
        src={background}
        alt=""
        fill
        sizes="100vw"
        className={style.photo}
        priority={false}
      />
      <span className={style.overlay} />
    </div>
  );
};

export default Backdrop;
