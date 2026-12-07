import { lazy } from 'react';
import type { Game } from '../types';
import { DiceIcon } from '../icons';

export const letterDobbelsteenGame: Game = {
  id: 'letterdobbelsteen',
  path: '/letterdobbelsteen',
  title: 'Letter-dobbelsteen',
  tagline: 'Rol een letter en speel een woord- of zinspel.',
  tag: 'Raden',
  description:
    'Kies hoe jullie willen spelen en gooi de dobbelsteen. Gooi je een ster? Dan mag je zelf een letter kiezen.',
  howToPlay: [
    'Kies een spelmodus (bijv. "Beginklank" of "Thema + letter").',
    'Kies bij "Thema" ook een thema, zoals dieren of eten.',
    'Tik op de dobbelsteen om een letter te rollen.',
    'Wild (⭐) betekent: kies zelf een letter!',
  ],
  icon: DiceIcon,
  supportsLevels: false,
  Component: lazy(() => import('./Game')),
};
