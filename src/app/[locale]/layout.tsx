import { Google_Sans } from "next/font/google";
import type { Metadata } from "next";
import Footer from "@/components/layout/Footer/Footer";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { BASE_URL } from "@/lib/constants";
import Header from "@/components/layout/Header/Header";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import PageLoader from "@/components/PageLoader/PageLoader";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/styles/globals.scss";

const googleSans = Google_Sans({
	variable: "--google-sans-font",
	weight: ["400", "500"],
	subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
});

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	title: {
		template: "%s | Natadent",
		default: "Natadent",
	},
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) notFound();

	setRequestLocale(locale);

	return (
		<html lang={locale} className={googleSans.variable}>
			<body>
				{/* <Loading /> */}
				<NextIntlClientProvider locale={locale}>
					<PageLoader>
						{/* <Banner /> */}
						<Header />
						{children}
						<Footer />
					</PageLoader>
				</NextIntlClientProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
