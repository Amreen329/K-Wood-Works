import { useState } from 'react';
import './BeforeAfter.css';

export default function BeforeAfter({ before, after, title }) {
  const [position, setPosition] = useState(50);

  if (!before || !after) return null;

  return (
    <div className="before-after">
      {title && <h3>{title}</h3>}
      <div
        className="before-after__container"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setPosition(((e.clientX - rect.left) / rect.width) * 100);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          const rect = e.currentTarget.getBoundingClientRect();
          setPosition(((touch.clientX - rect.left) / rect.width) * 100);
        }}
      >
        <img src={after} alt="After" className="before-after__after" />
        <div className="before-after__before" style={{ width: `${position}%` }}>
          <img src={before} alt="Before" style={{ width: `${10000 / position}%`, maxWidth: 'none' }} />
        </div>
        <div className="before-after__slider" style={{ left: `${position}%` }} />
        <span className="before-after__label before-after__label--before">Before</span>
        <span className="before-after__label before-after__label--after">After</span>
      </div>
    </div>
  );
}
