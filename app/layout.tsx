import './globals.css'
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import type { Metadata } from 'next'
import Providers from '@/redux/Provider';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
	title: 'CNC Lab',
	description: 'Research lab at Kasetart University',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="th">
			<body>
				<Theme>
					<Providers>
						<Navbar />
						{children}
					</Providers>
				</Theme>
			</body>
		</html>
	)
}
