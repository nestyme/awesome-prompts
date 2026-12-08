import React from 'react';
import {Calendar, Users} from 'lucide-react';
import {StarIcon} from '@heroicons/react/24/solid';

export const Film: React.FC = () => (
  <div>
    <Calendar size={32} />
    <Users size={32} />
    <StarIcon width={32} />
    <p>Loved by teams ⭐ 4.9</p>
    <span className="material-icons">bolt</span>
    <img src="star-crop.png" width={28} height={28} />
    <p>Ready ✅</p>
  </div>
);
