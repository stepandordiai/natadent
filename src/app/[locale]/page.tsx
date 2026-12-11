import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/Container/Container";
import CopyBtn from "@/components/CopyBtn/CopyBtn";
import type { Metadata } from "next";
import { BASE_URL, TEL } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";
import "./styles.scss";

import services from "@/data/services.json";

const categories = [
	{ key: "examination", desc: "services.examination.desc" },
	{ key: "dentalHygiene", desc: "services.dentalHygiene.desc" },
	{ key: "whitening", desc: "services.whitening.desc" },
	{ key: "fillings", desc: "services.fillings.desc" },
	{ key: "endodontics", desc: "services.endodontics.desc" },
	{ key: "surgery", desc: "services.surgery.desc" },
].map((category) => {
	const offerings = services.filter(
		(service) => service.type === `services.${category.key}.title`,
	);

	return {
		...category,
		count: offerings.length,
		startingPrice:
			offerings.length > 0
				? Math.min(...offerings.map((service) => service.price))
				: null,
	};
});

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "home.meta" });

	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, `${BASE_URL}/${l}/`]),
	);
	return {
		// TODO: learn this
		title: { absolute: t("title") },
		description: t("description"),
		alternates: {
			canonical: `${BASE_URL}/${locale}/`,
			languages: {
				...languages,
				"x-default": `${BASE_URL}/${routing.defaultLocale}/`,
			},
		},
	};
}

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Dentist",
		"@id": `${BASE_URL}/#clinic`,
		name: "Natadent",
		legalName: "NATADENT s.r.o.",
		url: BASE_URL,
		logo: `${BASE_URL}/logo/tooth.png`,
		image: `${BASE_URL}/logo/tooth.png`,
		description:
			"Moderní zubní klinika v Kolíně. Stomatologická péče, dentální hygiena, bělení zubů, výplně, endodoncie a stomatochirurgie.",
		telephone: "+420773853539",
		email: "info@natadent.cz",
		priceRange: "$$",
		currenciesAccepted: "CZK",
		address: {
			"@type": "PostalAddress",
			streetAddress: "Pod Hroby 1026",
			addressLocality: "Kolín",
			postalCode: "280 02",
			addressCountry: "CZ",
		},
		hasMap: "https://maps.app.goo.gl/z5moH8T3Wa4Wmt2s5",
		geo: {
			"@type": "GeoCoordinates",
			latitude: 50.0243003,
			longitude: 15.2143518,
		},
		openingHoursSpecification: [
			{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
				opens: "09:00",
				closes: "16:00",
			},
		],
		sameAs: [
			"https://www.facebook.com/p/Zubn%C3%AD-klinika-Natadent-61589092481570/",
		],
		potentialAction: {
			"@type": "ReserveAction",
			target: "https://natadent.xdent.cz/wizard/clinic-selection",
		},
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<main>
				<Container>
					<div className="home-top">
						<div className="home-top__logo">
							<img
								className="home-top__logo-icon"
								src="/logo/tooth.png"
								alt="Natadent logo"
							/>
						</div>
						<h1 className="home-top__title">{t("home.heading")}</h1>
						<div className="home-container">
							<p style={{ fontWeight: 500, marginBottom: 5 }}>
								NATADENT s.r.o.
							</p>
							<p style={{ marginBottom: 5 }}>
								IČO <CopyBtn />
							</p>
							<p style={{ fontWeight: 500, marginBottom: 5 }}>{t("tel")}</p>
							<a
								style={{ marginBottom: 5 }}
								className="link"
								href={`tel:${TEL}`}
							>
								{TEL}
							</a>
							<p style={{ fontWeight: 500, marginBottom: 5 }}>
								{t("whereWeAre")}
							</p>
							<a
								className="link"
								href="https://maps.app.goo.gl/z5moH8T3Wa4Wmt2s5"
								target="_blank"
							>
								Pod Hroby 1026, 280 02 Kolín 2
							</a>
						</div>
						<a
							className="link-btn"
							href="https://natadent.xdent.cz/wizard/clinic-selection"
							target="_blank"
						>
							<span>{t("bookOnline")}</span>
							<span>
								<ArrowRightIcon size={20} />
							</span>
						</a>
					</div>
					<div className="home__services" id="sluzby">
						<h2 className="home__services-title">{t("services_title")}</h2>
						<div className="home__services-grid">
							{categories.map((category, i) => (
								<div key={category.key} className="home__service-card">
									<div>
										<span>({`0${i + 1}`})</span>
										<h3 className="home__service-card-heading">
											{t(`services.${category.key}.title`)}
										</h3>
									</div>
									<p>{t(category.desc)}</p>
									{/* <div className="home__service-card-info"> */}
									{/* <span>{category.count} services</span> */}
									{category.startingPrice !== null && (
										<span style={{ marginLeft: "auto", marginTop: "auto" }}>
											{t("from")}{" "}
											{category.startingPrice.toLocaleString(locale)} Kč
										</span>
									)}
									{/* </div> */}
								</div>
							))}
						</div>
					</div>
				</Container>
			</main>
		</>
	);
}
