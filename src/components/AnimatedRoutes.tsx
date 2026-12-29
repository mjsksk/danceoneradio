import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageTransition } from './PageTransition';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AdminRoute } from '@/components/AdminRoute';

import { lazy, Suspense } from 'react';

import Index from '@/pages/Index';
import NotFound from '@/pages/NotFound';

// Lazy-load all non-critical pages
const Shows = lazy(() => import('@/pages/Shows'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const LoveParade2005 = lazy(() => import('@/pages/LoveParade2005'));
const LoveParade2006 = lazy(() => import('@/pages/LoveParade2006'));
const Downloads = lazy(() => import('@/pages/Downloads'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Love = lazy(() => import('@/pages/Love'));
const Dmca = lazy(() => import('@/pages/Dmca'));
const Contact = lazy(() => import('@/pages/Contact'));
const PlayerPage = lazy(() => import('@/pages/PlayerPage'));
const Stage = lazy(() => import('@/pages/Stage'));
const ConsentPreview = lazy(() => import('@/pages/ConsentPreview'));
const Episode389 = lazy(() => import('@/pages/Episode389'));
const Episode390 = lazy(() => import('@/pages/Episode390'));
const Episode391 = lazy(() => import('@/pages/Episode391'));
const Episode392 = lazy(() => import('@/pages/Episode392'));
const Episode393 = lazy(() => import('@/pages/Episode393'));
const Episode394 = lazy(() => import('@/pages/Episode394'));
const Episode395 = lazy(() => import('@/pages/Episode395'));
const Episode396 = lazy(() => import('@/pages/Episode396'));
const Episode397 = lazy(() => import('@/pages/Episode397'));
const Episode398 = lazy(() => import('@/pages/Episode398'));
const Episode399 = lazy(() => import('@/pages/Episode399'));
const Episode400 = lazy(() => import('@/pages/Episode400'));
const Episode401 = lazy(() => import('@/pages/Episode401'));
const Episode402 = lazy(() => import('@/pages/Episode402'));
const Episode403 = lazy(() => import('@/pages/Episode403'));
const Episode404 = lazy(() => import('@/pages/Episode404'));
const Episode405 = lazy(() => import('@/pages/Episode405'));
const Episode406 = lazy(() => import('@/pages/Episode406'));
const Episode407 = lazy(() => import('@/pages/Episode407'));
const Episode408 = lazy(() => import('@/pages/Episode408'));
const Episode409 = lazy(() => import('@/pages/Episode409'));
const Episode410 = lazy(() => import('@/pages/Episode410'));
const Episode411 = lazy(() => import('@/pages/Episode411'));
const Episode412 = lazy(() => import('@/pages/Episode412'));
const Episode413 = lazy(() => import('@/pages/Episode413'));
const Episode414 = lazy(() => import('@/pages/Episode414'));
const Episode415 = lazy(() => import('@/pages/Episode415'));
const Episode416 = lazy(() => import('@/pages/Episode416'));
const Episode417 = lazy(() => import('@/pages/Episode417'));
const Episode418 = lazy(() => import('@/pages/Episode418'));
const Episode419 = lazy(() => import('@/pages/Episode419'));
const Episode420 = lazy(() => import('@/pages/Episode420'));
const Episode421 = lazy(() => import('@/pages/Episode421'));
const Episode422 = lazy(() => import('@/pages/Episode422'));
const Episode423 = lazy(() => import('@/pages/Episode423'));
const Episode424 = lazy(() => import('@/pages/Episode424'));
const Episode425 = lazy(() => import('@/pages/Episode425'));
const Episode426 = lazy(() => import('@/pages/Episode426'));
const Episode427 = lazy(() => import('@/pages/Episode427'));
const Episode428 = lazy(() => import('@/pages/Episode428'));
const Episode429 = lazy(() => import('@/pages/Episode429'));
const Episode430 = lazy(() => import('@/pages/Episode430'));
const Episode431 = lazy(() => import('@/pages/Episode431'));
const Episode432 = lazy(() => import('@/pages/Episode432'));
const Episode433 = lazy(() => import('@/pages/Episode433'));
const Episode434 = lazy(() => import('@/pages/Episode434'));
const Episode435 = lazy(() => import('@/pages/Episode435'));
const News = lazy(() => import('@/pages/News'));
const NewsTopStories = lazy(() => import('@/pages/NewsTopStories'));
const NewsArtistsReleases = lazy(() => import('@/pages/NewsArtistsReleases'));
const NewsFestivalsEvents = lazy(() => import('@/pages/NewsFestivalsEvents'));
const NewsIndustryCulture = lazy(() => import('@/pages/NewsIndustryCulture'));
const About = lazy(() => import('@/pages/About'));
const Advertise = lazy(() => import('@/pages/Advertise'));
const DesktopPlayer = lazy(() => import('@/pages/DesktopPlayer'));
const Auth = lazy(() => import('@/pages/Auth'));
const Account = lazy(() => import('@/pages/Account'));
const Admin = lazy(() => import('@/pages/Admin'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const Merch = lazy(() => import('@/pages/Merch'));
const Tracks = lazy(() => import('@/pages/Tracks'));
const Playlist = lazy(() => import('@/pages/Playlist'));
const TrackPage = lazy(() => import('@/pages/TrackPage'));
const Wh0PlaysSession222 = lazy(() => import('@/pages/Wh0PlaysSession222'));
const Wh0PlaysSession223 = lazy(() => import('@/pages/Wh0PlaysSession223'));
const Wh0PlaysSession224 = lazy(() => import('@/pages/Wh0PlaysSession224'));
const Wh0PlaysSession225 = lazy(() => import('@/pages/Wh0PlaysSession225'));
const Wh0PlaysSession226 = lazy(() => import('@/pages/Wh0PlaysSession226'));
const Wh0PlaysSession230 = lazy(() => import('@/pages/Wh0PlaysSession230'));
const Wh0PlaysSession232 = lazy(() => import('@/pages/Wh0PlaysSession232'));
const Wh0PlaysSession233 = lazy(() => import('@/pages/Wh0PlaysSession233'));
const Wh0PlaysSession235 = lazy(() => import('@/pages/Wh0PlaysSession235'));
const Wh0PlaysSession236 = lazy(() => import('@/pages/Wh0PlaysSession236'));
const Wh0PlaysSession238 = lazy(() => import('@/pages/Wh0PlaysSession238'));
const Wh0PlaysSession239 = lazy(() => import('@/pages/Wh0PlaysSession239'));
const Wh0PlaysSession240 = lazy(() => import('@/pages/Wh0PlaysSession240'));
const Wh0PlaysSession241 = lazy(() => import('@/pages/Wh0PlaysSession241'));
const Wh0PlaysSession242 = lazy(() => import('@/pages/Wh0PlaysSession242'));
const Wh0PlaysSession243 = lazy(() => import('@/pages/Wh0PlaysSession243'));
const Wh0PlaysSession244 = lazy(() => import('@/pages/Wh0PlaysSession244'));
const Wh0PlaysSession245 = lazy(() => import('@/pages/Wh0PlaysSession245'));
const Wh0PlaysSession246 = lazy(() => import('@/pages/Wh0PlaysSession246'));
const Wh0PlaysSession247 = lazy(() => import('@/pages/Wh0PlaysSession247'));
const Wh0PlaysSession248 = lazy(() => import('@/pages/Wh0PlaysSession248'));
const Wh0PlaysSession249 = lazy(() => import('@/pages/Wh0PlaysSession249'));
const Wh0PlaysSession250 = lazy(() => import('@/pages/Wh0PlaysSession250'));
const Wh0PlaysSession251 = lazy(() => import('@/pages/Wh0PlaysSession251'));
const Wh0PlaysSession256 = lazy(() => import('@/pages/Wh0PlaysSession256'));
const Wh0PlaysSession257 = lazy(() => import('@/pages/Wh0PlaysSession257'));
const Wh0PlaysSession258 = lazy(() => import('@/pages/Wh0PlaysSession258'));
const Wh0PlaysSession259 = lazy(() => import('@/pages/Wh0PlaysSession259'));
const Wh0PlaysSession260 = lazy(() => import('@/pages/Wh0PlaysSession260'));
const Wh0PlaysSession261 = lazy(() => import('@/pages/Wh0PlaysSession261'));
const Wh0PlaysSession262 = lazy(() => import('@/pages/Wh0PlaysSession262'));
const SongRequests = lazy(() => import('@/pages/SongRequests'));
const Genres = lazy(() => import('@/pages/Genres'));
const Genre = lazy(() => import('@/pages/Genre'));
const BestProgressiveHouse2024 = lazy(() => import('@/pages/BestProgressiveHouse2024'));
const HistoryOfProgressiveHouse = lazy(() => import('@/pages/HistoryOfProgressiveHouse'));
const HouseVsTechHouseVsTechno = lazy(() => import('@/pages/HouseVsTechHouseVsTechno'));

// These utility routes are deliberately excluded from the public sitemap and blocked in robots.txt.
// Keeping them in one explicit map prevents automated sitemap checks from treating them as indexable pages.
const PRIVATE_ROUTES = {
  admin: '/admin',
  desktop: '/desktop',
  auth: '/auth',
  account: '/account',
  resetPassword: '/reset-password',
} as const;

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Index /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/shows" element={<PageTransition><Shows /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/gallery/love-parade-2005" element={<PageTransition><LoveParade2005 /></PageTransition>} />
        <Route path="/gallery/love-parade-2006" element={<PageTransition><LoveParade2006 /></PageTransition>} />
        <Route path="/apps" element={<PageTransition><Downloads /></PageTransition>} />
        <Route path="/downloads" element={<PageTransition><Downloads /></PageTransition>} />
        <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
        <Route path="/love" element={<PageTransition><Love /></PageTransition>} />
        <Route path="/dmca" element={<PageTransition><Dmca /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/advertise" element={<PageTransition><Advertise /></PageTransition>} />
        <Route path="/player" element={<PageTransition><PlayerPage /></PageTransition>} />
        <Route path="/stage" element={<Stage />} />
        <Route path="/consent-preview" element={<ConsentPreview />} />
        <Route path="/episode/389" element={<PageTransition><Episode389 /></PageTransition>} />
        <Route path="/episode/390" element={<PageTransition><Episode390 /></PageTransition>} />
        <Route path="/episode/391" element={<PageTransition><Episode391 /></PageTransition>} />
        <Route path="/episode/392" element={<PageTransition><Episode392 /></PageTransition>} />
        <Route path="/episode/393" element={<PageTransition><Episode393 /></PageTransition>} />
        <Route path="/episode/394" element={<PageTransition><Episode394 /></PageTransition>} />
        <Route path="/episode/395" element={<PageTransition><Episode395 /></PageTransition>} />
        <Route path="/episode/396" element={<PageTransition><Episode396 /></PageTransition>} />
        <Route path="/episode/397" element={<PageTransition><Episode397 /></PageTransition>} />
        <Route path="/episode/398" element={<PageTransition><Episode398 /></PageTransition>} />
        <Route path="/episode/399" element={<PageTransition><Episode399 /></PageTransition>} />
        <Route path="/episode/400" element={<PageTransition><Episode400 /></PageTransition>} />
        <Route path="/episode/401" element={<PageTransition><Episode401 /></PageTransition>} />
        <Route path="/episode/402" element={<PageTransition><Episode402 /></PageTransition>} />
        <Route path="/episode/403" element={<PageTransition><Episode403 /></PageTransition>} />
        <Route path="/episode/404" element={<PageTransition><Episode404 /></PageTransition>} />
        <Route path="/episode/405" element={<PageTransition><Episode405 /></PageTransition>} />
        <Route path="/episode/406" element={<PageTransition><Episode406 /></PageTransition>} />
        <Route path="/episode/407" element={<PageTransition><Episode407 /></PageTransition>} />
        <Route path="/episode/408" element={<PageTransition><Episode408 /></PageTransition>} />
        <Route path="/episode/409" element={<PageTransition><Episode409 /></PageTransition>} />
        <Route path="/episode/410" element={<PageTransition><Episode410 /></PageTransition>} />
        <Route path="/episode/411" element={<PageTransition><Episode411 /></PageTransition>} />
        <Route path="/episode/412" element={<PageTransition><Episode412 /></PageTransition>} />
        <Route path="/episode/413" element={<PageTransition><Episode413 /></PageTransition>} />
        <Route path="/episode/414" element={<PageTransition><Episode414 /></PageTransition>} />
        <Route path="/episode/415" element={<PageTransition><Episode415 /></PageTransition>} />
        <Route path="/episode/416" element={<PageTransition><Episode416 /></PageTransition>} />
        <Route path="/episode/417" element={<PageTransition><Episode417 /></PageTransition>} />
        <Route path="/episode/418" element={<PageTransition><Episode418 /></PageTransition>} />
        <Route path="/episode/419" element={<PageTransition><Episode419 /></PageTransition>} />
        <Route path="/episode/420" element={<PageTransition><Episode420 /></PageTransition>} />
        <Route path="/episode/421" element={<PageTransition><Episode421 /></PageTransition>} />
        <Route path="/episode/422" element={<PageTransition><Episode422 /></PageTransition>} />
<Route path="/episode/423" element={<PageTransition><Episode423 /></PageTransition>} />
        <Route path="/episode/424" element={<PageTransition><Episode424 /></PageTransition>} />
        <Route path="/episode/425" element={<PageTransition><Episode425 /></PageTransition>} />
        <Route path="/episode/426" element={<PageTransition><Episode426 /></PageTransition>} />
<Route path="/episode/427" element={<PageTransition><Episode427 /></PageTransition>} />
        <Route path="/episode/428" element={<PageTransition><Episode428 /></PageTransition>} />
        <Route path="/episode/429" element={<PageTransition><Episode429 /></PageTransition>} />
        <Route path="/episode/430" element={<PageTransition><Episode430 /></PageTransition>} />
        <Route path="/episode/431" element={<PageTransition><Episode431 /></PageTransition>} />
        <Route path="/episode/432" element={<PageTransition><Episode432 /></PageTransition>} />
        <Route path="/episode/433" element={<PageTransition><Episode433 /></PageTransition>} />
        <Route path="/episode/434" element={<PageTransition><Episode434 /></PageTransition>} />
        <Route path="/episode/435" element={<PageTransition><Episode435 /></PageTransition>} />
        <Route path="/news" element={<PageTransition><News /></PageTransition>} />
        <Route path="/news/top-stories" element={<PageTransition><NewsTopStories /></PageTransition>} />
        <Route path="/news/artists-releases" element={<PageTransition><NewsArtistsReleases /></PageTransition>} />
        <Route path="/news/festivals-events" element={<PageTransition><NewsFestivalsEvents /></PageTransition>} />
        <Route path="/news/industry-culture" element={<PageTransition><NewsIndustryCulture /></PageTransition>} />
        <Route path={PRIVATE_ROUTES.admin} element={<PageTransition><AdminRoute><Admin /></AdminRoute></PageTransition>} />
        <Route path={PRIVATE_ROUTES.desktop} element={<PageTransition><DesktopPlayer /></PageTransition>} />
        <Route path={PRIVATE_ROUTES.auth} element={<PageTransition><Auth /></PageTransition>} />
        <Route path={PRIVATE_ROUTES.account} element={<PageTransition><ProtectedRoute><Account /></ProtectedRoute></PageTransition>} />
        <Route path={PRIVATE_ROUTES.resetPassword} element={<PageTransition><ResetPassword /></PageTransition>} />
        <Route path="/merch" element={<PageTransition><Merch /></PageTransition>} />
        <Route path="/playlist" element={<PageTransition><Playlist /></PageTransition>} />
        <Route path="/track-history" element={<PageTransition><Playlist /></PageTransition>} />
        <Route path="/tracks" element={<PageTransition><Tracks /></PageTransition>} />
        <Route path="/track/:slug" element={<PageTransition><TrackPage /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/222" element={<PageTransition><Wh0PlaysSession222 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/223" element={<PageTransition><Wh0PlaysSession223 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/224" element={<PageTransition><Wh0PlaysSession224 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/225" element={<PageTransition><Wh0PlaysSession225 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/226" element={<PageTransition><Wh0PlaysSession226 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/230" element={<PageTransition><Wh0PlaysSession230 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/232" element={<PageTransition><Wh0PlaysSession232 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/233" element={<PageTransition><Wh0PlaysSession233 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/235" element={<PageTransition><Wh0PlaysSession235 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/236" element={<PageTransition><Wh0PlaysSession236 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/238" element={<PageTransition><Wh0PlaysSession238 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/239" element={<PageTransition><Wh0PlaysSession239 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/240" element={<PageTransition><Wh0PlaysSession240 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/241" element={<PageTransition><Wh0PlaysSession241 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/242" element={<PageTransition><Wh0PlaysSession242 /></PageTransition>} />
<Route path="/show/wh0-plays-sessions/243" element={<PageTransition><Wh0PlaysSession243 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/244" element={<PageTransition><Wh0PlaysSession244 /></PageTransition>} />
<Route path="/show/wh0-plays-sessions/245" element={<PageTransition><Wh0PlaysSession245 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/246" element={<PageTransition><Wh0PlaysSession246 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/247" element={<PageTransition><Wh0PlaysSession247 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/248" element={<PageTransition><Wh0PlaysSession248 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/249" element={<PageTransition><Wh0PlaysSession249 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/250" element={<PageTransition><Wh0PlaysSession250 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/251" element={<PageTransition><Wh0PlaysSession251 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/256" element={<PageTransition><Wh0PlaysSession256 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/257" element={<PageTransition><Wh0PlaysSession257 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/258" element={<PageTransition><Wh0PlaysSession258 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/259" element={<PageTransition><Wh0PlaysSession259 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/260" element={<PageTransition><Wh0PlaysSession260 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/261" element={<PageTransition><Wh0PlaysSession261 /></PageTransition>} />
        <Route path="/show/wh0-plays-sessions/262" element={<PageTransition><Wh0PlaysSession262 /></PageTransition>} />
        <Route path="/requests" element={<PageTransition><SongRequests /></PageTransition>} />
        <Route path="/genres" element={<PageTransition><Genres /></PageTransition>} />
        <Route path="/genres/:slug" element={<PageTransition><Genre /></PageTransition>} />
        <Route path="/news/best-progressive-house-tracks-2024" element={<PageTransition><BestProgressiveHouse2024 /></PageTransition>} />
        <Route path="/news/history-of-progressive-house" element={<PageTransition><HistoryOfProgressiveHouse /></PageTransition>} />
        <Route path="/news/house-vs-tech-house-vs-techno" element={<PageTransition><HouseVsTechHouseVsTechno /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />

      </Routes>
    </AnimatePresence>
    </Suspense>
  );
}
