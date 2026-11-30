// Entry for the prototype's landing page: the live webAgen website's home route (its scroll landing,
// shown while the chat is empty), built from the web-a-gen source by build.sh.
// Prototype rules: no agent behind the page, so no socket and questions in the chat input do nothing;
// the nav at the top is visual only.
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from '@tanstack/react-router'
import { I18nextProvider } from 'react-i18next'
import { useSocketStore } from '@core/stores/socketStore'
import { useTheme } from '@core/stores/themeStore'
import { CustomCursor } from '@website/components/common/custom-cursor'
import { ScrollLanding } from '@website/features/home/(components)/landing/scroll-landing'
import i18n from '@website/i18n'
import '@website/index.css'

// Questions and suggested prompts do nothing (no "not connected" toast either).
useSocketStore.setState({ sendPrompt: () => false, cancelPrompt: () => {} })

// The nav is visual only: its links and buttons don't act.
document.addEventListener(
	'click',
	(e) => {
		if ((e.target as Element | null)?.closest('header')) {
			e.preventDefault()
			e.stopPropagation()
		}
	},
	true
)

// The app's root without the socket connection, and the home route as it renders while the chat is empty
// (HomePage shows <ScrollLanding /> then; importing it directly leaves the agent view out of the bundle).
const Root = () => {
	useTheme()
	return (
		<>
			<Outlet />
			<CustomCursor />
		</>
	)
}
const rootRoute = createRootRoute({ component: Root })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: ScrollLanding })
const router = createRouter({
	routeTree: rootRoute.addChildren([homeRoute]),
	history: createMemoryHistory({ initialEntries: ['/'] }),
})

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
	<I18nextProvider i18n={i18n}>
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
		</QueryClientProvider>
	</I18nextProvider>
)
