import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { useRoute } from './lib/router';
import { startSync } from './lib/api';
import { IconHome, IconPlan, IconBook, IconPuzzle, IconKing, IconTrophy, IconSearch, IconUser } from './components/Icons';
import { PieceIcon } from './lib/text';
import Today from './views/Today';
import Plan from './views/Plan';
import LessonPlayer from './views/LessonPlayer';

const Openings = lazy(() => import('./views/Openings'));
const Explorer = lazy(() => import('./views/Explorer'));
const Drill = lazy(() => import('./views/Drill'));
const Tactics = lazy(() => import('./views/Tactics'));
const Puzzles = lazy(() => import('./views/Puzzles'));
const Endgames = lazy(() => import('./views/Endgames'));
const Games = lazy(() => import('./views/Games'));
const GameViewer = lazy(() => import('./views/GameViewer'));
const Analysis = lazy(() => import('./views/Analysis'));
const Profile = lazy(() => import('./views/Profile'));
const DevBoard = lazy(() => import('./views/DevBoard'));

const NAV: { href: string; label: string; short: string; icon: ReactNode; match: string[]; mobile?: boolean }[] = [
  { href: '#/', label: 'Hoje', short: 'Hoje', icon: <IconHome />, match: [''], mobile: true },
  { href: '#/plano', label: 'Trilha de estudos', short: 'Trilha', icon: <IconPlan />, match: ['plano', 'trilha', 'licao'], mobile: true },
  { href: '#/aberturas', label: 'Aberturas', short: 'Aberturas', icon: <IconBook />, match: ['aberturas', 'explorador', 'treino'], mobile: true },
  { href: '#/taticas', label: 'Táticas', short: 'Táticas', icon: <IconPuzzle />, match: ['taticas', 'puzzles'], mobile: true },
  { href: '#/finais', label: 'Finais', short: 'Finais', icon: <IconKing />, match: ['finais'] },
  { href: '#/partidas', label: 'Partidas', short: 'Partidas', icon: <IconTrophy />, match: ['partidas', 'partida'], mobile: true },
  { href: '#/analise', label: 'Análise', short: 'Análise', icon: <IconSearch />, match: ['analise'] },
  { href: '#/perfil', label: 'Perfil', short: 'Perfil', icon: <IconUser />, match: ['perfil'] },
];

export default function App() {
  const { parts, params } = useRoute();
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    startSync();
    const onToast = (e: Event) => {
      setToast((e as CustomEvent).detail);
      window.setTimeout(() => setToast(null), 2600);
    };
    window.addEventListener('academia-toast', onToast);
    return () => window.removeEventListener('academia-toast', onToast);
  }, []);
  const section = parts[0] ?? '';

  let page: ReactNode;
  switch (section) {
    case '':
      page = <Today />;
      break;
    case 'plano':
    case 'trilha':
      page = <Plan />;
      break;
    case 'licao':
      page = <LessonPlayer id={parts[1]} />;
      break;
    case 'aberturas':
      page = <Openings />;
      break;
    case 'explorador':
      page = <Explorer moves={params.get('lances') ?? ''} />;
      break;
    case 'treino':
      page = <Drill lessonId={params.get('licao')} />;
      break;
    case 'taticas':
      page = <Tactics />;
      break;
    case 'puzzles':
      page = <Puzzles theme={params.get('tema')} count={params.get('n') ? +params.get('n')! : null} source={params.get('fonte')} />;
      break;
    case 'finais':
      page = <Endgames />;
      break;
    case 'partidas':
      page = <Games />;
      break;
    case 'partida':
      page = <GameViewer id={parts[1]} />;
      break;
    case 'analise':
      page = (
        <Analysis
          key={params.toString()}
          fen={params.get('fen')}
          pgn={params.get('pgn')}
          play={params.get('jogar') as 'w' | 'b' | null}
          goal={params.get('meta')}
          title={params.get('titulo')}
        />
      );
      break;
    case 'perfil':
      page = <Profile />;
      break;
    case 'dev':
      page = <DevBoard />;
      break;
    default:
      page = <div className="empty-state">Página não encontrada.</div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <a className="brand" href="#/">
          <span className="brand-logo">
            <PieceIcon piece="wN" size={26} />
          </span>
          Academia
        </a>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={'nav-item' + (n.match.includes(section) ? ' active' : '')}>
            {n.icon}
            {n.label}
          </a>
        ))}
      </aside>
      <main className="main">
        <Suspense fallback={<div className="empty-state">Carregando…</div>}>{page}</Suspense>
      </main>
      <nav className="bottom-nav">
        {NAV.filter((n) => n.mobile).map((n) => (
          <a key={n.href} href={n.href} className={n.match.includes(section) ? 'active' : ''}>
            {n.icon}
            {n.short}
          </a>
        ))}
        <a href="#/perfil" className={section === 'perfil' || section === 'analise' || section === 'finais' ? 'active' : ''}>
          <IconUser />
          Mais
        </a>
      </nav>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
