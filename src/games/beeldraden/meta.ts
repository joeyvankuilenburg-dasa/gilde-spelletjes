import { lazy } from 'react';
import type { Game } from '../types';
import { ImageIcon } from '../icons';

export const beeldradenGame: Game = {
  id: 'beeldraden',
  path: '/beeldraden',
  title: 'Beeldraden',
  tagline: 'Beschrijf samen wat je op de foto ziet.',
  tag: 'Beschrijven',
  description:
    'Bekijk de foto en vertel wat je ziet. Wie staat erop? Welke kleuren zie je? De ander kan vragen stellen of iets toevoegen.',
  howToPlay: [
    'Bekijk de foto en beschrijf wat je ziet: wat, waar, wie, hoe.',
    'De ander luistert, stelt vragen of vult aan.',
    'Toon eventueel de hint als jullie vastlopen.',
    'Druk op "Volgende foto" voor een nieuw beeld.',
  ],
  icon: ImageIcon,
  supportsLevels: false,
  Component: lazy(() => import('./Game')),
};
