# Using the portfolio components

Copy the three files under assets into one project folder. Keep the style import in an entry point allowed by the framework. The component module is a client component. Supply serializable props across a Next.js server boundary. Bind event handlers, language switching and theme controls inside a client wrapper. In TypeScript projects with strict import rules, migrate props to the project's own types. Use one Deck per document.

## Composition

Assume all content and translated labels come from the host project. The following fragment shows the component boundaries. Complete the missing sections with real data before delivery.

~~~jsx
import { Deck, Name, Collage, Reels, Compare, Project, Ticker, ContactRow } from './portfolio.jsx';

const panels = [
  {id:'intro', label:t.home, content:<div className="zp-grid">
    <div><Name text={owner.name}/><p>{owner.bio}</p></div>
    <Collage portrait={owner.image} alt={owner.alt} clips={teasers} badge={owner.badge}/>
  </div>},
  clips.length > 0 && {id:'edits', label:t.videos, tone:'cinema', dark:true,
    content:<><h2>{t.videos}</h2><Reels clips={clips} labels={t}/></>},
  pairs.length > 0 && {id:'compare', label:t.compare, tone:'cinema', dark:true,
    content:<div className="zp-grid">{pairs.map(pair=>
      <Compare key={pair.id} {...pair} raw={t.raw} edited={t.edited}/>)}</div>},
  flagship && {id:'feature',label:flagship.title,tone:'forest',dark:true,content:featureView},
  projects.length > 0 && {id:'projects',label:t.work,content:<div className="zp-grid">
    {projects.map(p=><Project key={p.href} {...p} action={t.visit}><p>{p.summary}</p></Project>)}
  </div>},
  resumeView && {id:'path',label:t.path,tone:'ivory',content:resumeView},
  groups.length > 0 && {id:'skills',label:t.tools,tone:'gold',content:groups.map((g,i)=>
    <div key={g.name}><h3>{g.name}</h3><Ticker items={g.items} reverse={i%2===1}/></div>)},
  contactView && {id:'contact',label:t.contact,tone:'red',dark:true,content:contactView}
].filter(Boolean);

return <Deck panels={panels} brand={brandMark} language={languageButton} labels={t}/>;
~~~

## Contracts and finishing work

- Give each panel a unique, stable, URL-safe id. Leave the document as the scrolling element. Avoid transformed ancestors around the fixed controls. Add project-specific heading hierarchy, calls to action, metrics, signature and time-based reveals. The phone layout uses a bottom rail and one column below 761 px. Use a shorter brand mark there.
- Pass an inline brand element without interactive children. Supply a single button as the language prop. Deck accepts nav, pause and resume labels. Reels accepts gallery, mute, unmute and full labels. Use a short title, unique src, lightweight poster, formatted duration, description, optional wide boolean, captions URL and lang for each clip. Supply WebVTT captions for dialogue. Check video playback and fullscreen with real media on target devices. Test the current mobile browser's autoplay and low-power settings.
- Pass before and after image URLs plus a descriptive label and optional ratio such as 4/5 to Compare. Set the grid to match each row's proportions using the design reference. Use aligned images. The wipe deliberately remains left-to-right.
- Build featureView with the flagship summary, verified metrics, status labels, stack and an accessible link. Combine a screenshot with a floating status badge only if accurate. Use Project for secondary sites with href, title, note, desktop and optional phone preview URLs. Set pan only for a long screenshot.
- Use an ordered list for resumeView with a current marker and dated roles. Use side panels for education and languages. Give Ticker enough labels to exceed the track width, otherwise use a static wrapping list.
- In contactView, use ContactRow for each approved public value with label, value, copy, done and fallback strings. If the owner uses a public profile for contact, render that link directly. Add a small footer. Never publish private values from account settings.
- Check fallback fonts, focus, language control, video status, and clipboard denial. On phones keep the lower controls above the fixed navigation. If a project already has a persistent header or motion preferences, integrate them in one place.
