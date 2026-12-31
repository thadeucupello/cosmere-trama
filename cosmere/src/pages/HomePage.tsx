import { useEffect } from 'react';
import Hero from '../sections/Hero';
import QuizBand from '../sections/QuizBand';
import LaunchSpotlight from '../sections/LaunchSpotlight';
import WhatIsCosmere from '../sections/WhatIsCosmere';
import WorldPosters from '../sections/WorldPosters';
import PathSelector from '../sections/PathSelector';
import LatestArticles from '../sections/LatestArticles';
import AboutAuthor from '../sections/AboutAuthor';

export default function HomePage() {
  useEffect(() => { document.title = 'Descubra a Cosmere | Brandon Sanderson na Editora Trama'; }, []);
  return <><Hero /><QuizBand /><LaunchSpotlight /><WhatIsCosmere /><WorldPosters /><PathSelector /><LatestArticles /><AboutAuthor /></>;
}
