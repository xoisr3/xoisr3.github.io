import {profile,topics} from './data.js';

function TopicCard({topic}){
  const inner=<>
    <h2>{topic.title}</h2>
    <span className="status">{topic.href?'Xem tài liệu →':'Sắp ra'}</span>
  </>;
  const className='card topic'+(topic.featured?' feature':'');
  return topic.href
    ? <a className={className+' link'} href={topic.href}>{inner}</a>
    : <section className={className} aria-label={topic.title+' — sắp ra'}>{inner}</section>;
}


const icons={
  github:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
  email:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>,
  tiktok:<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>,
  youtube:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>,
};

export default function App(){return <main className="wrap">
  <header className="profile card">
    <img className="avatar" src={profile.avatar} alt={'Ảnh đại diện của '+profile.name} width="112" height="112"/>
    <div className="info">
      <h1>{profile.name}</h1>
      <p className="bio">{profile.bio}</p>
      <nav className="links" aria-label="Liên kết">
        <a className="icon-btn" href="https://github.com/xoisr3" aria-label="GitHub" title="GitHub">{icons.github}</a>
        <a className="icon-btn" href={'mailto:'+profile.email} aria-label={'Email '+profile.email} title={profile.email}>{icons.email}</a>
        <a className="icon-btn" href="https://www.tiktok.com/@xoisr3" aria-label="TikTok" title="TikTok">{icons.tiktok}</a>
        <a className="icon-btn" href="https://www.youtube.com/@xoisr3" aria-label="YouTube" title="YouTube">{icons.youtube}</a>
      </nav>
    </div>
  </header>

  <div className="topics">
    {topics.map(t=><TopicCard key={t.title} topic={t}/>)}
  </div>

  <footer>© {profile.name}</footer>
</main>}
