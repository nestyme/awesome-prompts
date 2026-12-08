import React from 'react';
import {Img, staticFile} from 'remotion';
import {Icon} from './icons/Icons';

export const Film: React.FC = () => (
  <div>
    <Icon name="calendar" size={40} />
    <Icon name="people" size={40} />
    <p>Loved by teams, rated 4.9</p>
    <Img src={staticFile('illustration-chat@4x.png')} width={120} height={120} />
  </div>
);
