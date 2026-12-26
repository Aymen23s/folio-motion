import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Deck, Name, Collage, Reels, Compare, Project, Ticker, ContactRow} from '../assets/portfolio.jsx';
import '../assets/portfolio.css';
import './preview.css';
import icon from '../assets/icon.svg';
const base = '/demo/';
const repo = 'https://github.com/Aymen23s/folio-motion';
const sources = [
  ['dune','Dune','Dune'],
  ['signal','Signal','Signal'],
  ['tide','Tide','Marée']
];
const copy = {
  en:{
    top:'Overview',reels:'Reels',compare:'Compare',projects:'Layouts',source:'Source',
    lang:'Switch to French',eyebrow:'LIVE COMPONENT DEMO / 01',
    hero:'Motion, in focus.',intro:'Folio Motion is an open-source React toolkit for presenting films, design work and visual comparisons. Try each component on this page.',
    start:'Explore the demo',work:'All artwork and clips are original sample material.',
    badge:'PLAY / SCROLL',
    reelIndex:'02 / SCREENING ROOM',reelHeading:'Three quiet studies.',reelIntro:'Swipe, use the arrows, or select a frame. These five-second loops are silent.',
    descriptions:['A slow approach to a drawn dune at sunset.','A drifting signal above a midnight horizon.','A coastal illustration moves toward the last light.'],
    compareIndex:'03 / COLOR STUDY',compareHeading:'One frame. Two moods.',compareText:'The shapes stay fixed. Changes to the sky, highlights and shadows shift the mood. Drag the divider to see both palettes.',
    before:'Cool grade',after:'Warm grade',slide:'Compare the cool and warm grades',slideHint:'Drag the divider or use the left and right arrow keys.',
    layoutsIndex:'04 / PROJECT CARDS',layoutsHeading:'Give the work room.',layoutsText:'Example cards for a desktop layout and a mobile screen. Both link to a working component above.',
    p1:'Screening room',p2:'Color study',p1d:'A film-first composition with a vertical reel on mobile.',p2d:'A side-by-side image comparison with a touch-friendly divider.',p1a:'Try the gallery',p2a:'Try the comparison',tag:'DEMO LAYOUT',
    kitIndex:'05 / THE TOOLKIT',kitHeading:'Made to be used.',kitText:'The original component library is MIT-licensed. Copy the React components and stylesheet into your own project, then supply your media.',
    repoLabel:'Repository URL',repoAction:'View on GitHub',footer:'Folio Motion · Aimen Chebini · Sample work only',
    labels:{pause:'Pause motion',resume:'Resume motion',nav:'Sections',gallery:'Silent reel gallery',full:'Full screen',play:'Play or pause clip',previous:'Previous clip',next:'Next clip'},
    types:['Sticky deck','3D reel gallery','Image comparison','Project cards','Animated name','Motion controls','Responsive layouts','Clipboard']
  },
  fr:{
    top:'Accueil',reels:'Vidéos',compare:'Comparer',projects:'Maquettes',source:'Code',
    lang:'Passer en anglais',eyebrow:'DÉMO INTERACTIVE / 01',
    hero:'Le mouvement en vue.',intro:'Folio Motion est une bibliothèque React open source pour présenter des films, des créations visuelles et des comparaisons. Essayez les composants sur cette page.',
    start:'Explorer la démo',work:'Les illustrations et les vidéos sont des créations de démonstration.',
    badge:'VOIR / DÉFILER',
    reelIndex:'02 / SALLE DE PROJECTION',reelHeading:'Trois études silencieuses.',reelIntro:'Balayez, utilisez les flèches ou choisissez une vidéo. Ces boucles de cinq secondes sont muettes.',
    descriptions:['Un lent rapprochement vers une dune dessinée, au coucher du soleil.','Un signal dérive au-dessus d’un horizon nocturne.','Une illustration du littoral se rapproche des dernières lueurs.'],
    compareIndex:'03 / ÉTUDE CHROMATIQUE',compareHeading:'Une image. Deux ambiances.',compareText:'Les formes restent identiques. Le ciel, les hautes lumières et les ombres changent. Déplacez le curseur pour découvrir les deux palettes.',
    before:'Tons froids',after:'Tons chauds',slide:'Comparer les tons froids et chauds',slideHint:'Déplacez le curseur ou utilisez les flèches gauche et droite.',
    layoutsIndex:'04 / CARTES DE PROJET',layoutsHeading:'Place aux créations.',layoutsText:'Des cartes exemples pour ordinateur et mobile. Elles mènent aux composants interactifs ci-dessus.',
    p1:'Salle de projection',p2:'Étude chromatique',p1d:'Une composition centrée sur la vidéo, avec un format vertical sur mobile.',p2d:'Une comparaison d’images dotée d’un curseur tactile.',p1a:'Essayer la galerie',p2a:'Essayer la comparaison',tag:'MAQUETTE DÉMO',
    kitIndex:'05 / LA BIBLIOTHÈQUE',kitHeading:'Prête à être utilisée.',kitText:'La bibliothèque originale est sous licence MIT. Copiez les composants React et la feuille de style dans votre projet, puis ajoutez vos médias.',
    repoLabel:'Adresse du dépôt',repoAction:'Voir sur GitHub',footer:'Folio Motion · Aimen Chebini · Créations de démonstration',
    labels:{pause:'Mettre les animations en pause',resume:'Reprendre les animations',nav:'Sections',gallery:'Galerie de vidéos muettes',full:'Plein écran',play:'Lire ou mettre en pause',previous:'Vidéo précédente',next:'Vidéo suivante'},
    types:['Panneaux empilés','Galerie 3D','Comparaison','Cartes de projet','Titre animé','Contrôle du mouvement','Responsive','Presse-papiers']
  }
};
function Label({children}){return <p className="demo-kicker"><span aria-hidden="true"/> {children}</p>}
function GithubArrow(){return <span aria-hidden="true">↗</span>}
function App(){
  const [lang,setLang] = useState('en');
  const t=copy[lang];
  useEffect(()=>{document.documentElement.lang=lang},[lang]);
  const clips=sources.map(([id,en,fr],i)=>({src:base+id+'.mp4',poster:base+id+'.svg',title:lang==='en'?en:fr,duration:'00:05',description:t.descriptions[i],silent:true,loop:true}));
  const panels=[
    {id:'overview',label:t.top,content:<div className="demo-hero zp-grid">
      <div className="demo-hero-copy"><Label>{t.eyebrow}</Label>
        <Name text={t.hero}/><p className="demo-lede">{t.intro}</p>
        <a className="demo-button" href="#reels">{t.start}<span aria-hidden="true">↓</span></a>
        <p className="demo-small">{t.work}</p>
      </div>
      <div className="demo-hero-art"><Collage portrait={base+'hero.svg'} alt={lang==='en'?'An illustrated sunset with mountains and a winding valley.':'Un coucher de soleil illustré, entre montagnes et vallée.'} badge={t.badge} clips={clips}/></div>
      <span className="demo-edition"><i/> FOLIO MOTION <b> / </b> VERSION 01</span>
    </div>},
    {id:'reels',label:t.reels,tone:'cinema',dark:true,content:<div className="demo-cinema">
      <Label>{t.reelIndex}</Label><h2>{t.reelHeading}</h2><p className="demo-panel-intro">{t.reelIntro}</p>
      <Reels clips={clips} labels={t.labels}/>
    </div>},
    {id:'compare',label:t.compare,tone:'ivory',content:<div className="demo-comparison zp-grid">
      <div><Label>{t.compareIndex}</Label><h2>{t.compareHeading}</h2><p className="demo-lede">{t.compareText}</p><p className="demo-small">{t.slideHint}</p></div>
      <Compare before={base+'cool.svg'} after={base+'warm.svg'} raw={t.before} edited={t.after} label={t.slide} ratio="4/3"/>
    </div>},
    {id:'layouts',label:t.projects,tone:'cinema',dark:true,content:<div className="demo-projects">
      <Label>{t.layoutsIndex}</Label><h2>{t.layoutsHeading}</h2><p className="demo-panel-intro">{t.layoutsText}</p>
      <div className="zp-grid">
        <Project href="#reels" desktop={base+'screen-desktop.svg'} phone={base+'screen-phone.svg'} title={t.p1} note={t.tag} action={t.p1a}><p>{t.p1d}</p></Project>
        <Project href="#compare" desktop={base+'grade-desktop.svg'} phone={base+'grade-phone.svg'} title={t.p2} note={t.tag} action={t.p2a}><p>{t.p2d}</p></Project>
      </div>
    </div>},
    {id:'source',label:t.source,tone:'red',dark:true,content:<div className="demo-toolkit">
      <Label>{t.kitIndex}</Label><figure className="demo-mark"><img src={icon} alt=""/></figure>
      <h2>{t.kitHeading}</h2><p className="demo-lede">{t.kitText}</p>
      <Ticker items={t.types.slice(0,4)}/><Ticker items={t.types.slice(4)} reverse/>
      <ContactRow label={t.repoLabel} value={repo} copy={lang==='en'?'Copy':'Copier'} done={lang==='en'?'Copied':'Copié'} fallback={lang==='en'?'Select and copy the URL':'Sélectionnez et copiez l’adresse'}/>
      <a className="demo-button" href={repo}>{t.repoAction}<GithubArrow/></a>
      <p className="demo-small">{t.footer}</p>
    </div>}
  ];
  return <Deck brand={<><img src={icon} alt=""/> <span>Folio Motion</span></>} panels={panels}
    language={<button className="demo-language" aria-label={t.lang} onClick={()=>setLang(lang==='en'?'fr':'en')}>{lang.toUpperCase()}<span aria-hidden="true">⌄</span></button>}
    labels={t.labels}/>;
}
createRoot(document.getElementById('root')).render(<App/>);
