import { lazy, Suspense } from "react";
import { createHashRouter, Navigate } from "react-router";

const Editor = lazy(() => import("./editor/Editor").then((m) => ({ default: m.Editor })));
const ProgramOutput = lazy(() => import("./output/OutputPage").then((m) => ({ default: m.ProgramOutput })));
const SceneOutput = lazy(() => import("./output/OutputPage").then((m) => ({ default: m.SceneOutput })));
const WidgetPage = lazy(() => import("./output/WidgetPage").then((m) => ({ default: m.WidgetPage })));

const withSuspense = (el: React.ReactNode) => <Suspense fallback={null}>{el}</Suspense>;

// ============================================================================
// Routes  (HASH routing)
//   #/                → Editor (control room). Never loaded by OBS.
//   #/output          → Program feed (follows the editor's active scene).
//   #/output/:scene   → A single fixed scene feed (OBS Browser Source).
//   #/widgets/:widget → A standalone transparent widget (OBS Browser Source).
//
// We use a HASH router (not a browser router) on purpose: OBS Browser Sources
// and new browser tabs load these URLs as fresh top-level documents. The
// preview/host has no SPA history fallback, so a real path like /output/gameplay
// would 404 to a blank white page. With hash routing the server always serves
// the app at "/", and the router reads the feed from the URL hash — which loads
// reliably everywhere, including OBS.
//
// All feeds share state via the broadcast store, so the editor drives them live.
// ============================================================================

export const router = createHashRouter([
  { path: "/", element: withSuspense(<Editor />) },
  { path: "/output", element: withSuspense(<ProgramOutput />) },
  { path: "/output/:scene", element: withSuspense(<SceneOutput />) },
  { path: "/widgets/:widget", element: withSuspense(<WidgetPage />) },
  { path: "*", element: <Navigate to="/" replace /> },
]);
