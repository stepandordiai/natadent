"use client";

import { useTranslations } from "next-intl";
import LngSelect from "@/components/common/LngSelect/LngSelect";
import { useState } from "react";
import Container from "@/components/Container/Container";
import Link from "next/link";
import { usePathname } from "@/i18n/navigation";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";
import { EMAIL, TEL } from "@/lib/constants";
import "./Header.scss";

const Header = () => {
	const t = useTranslations();
	const pathname = usePathname();

	const [isMenuActive, setIsMenuActive] = useState(false);
	const [menuDdExpanded, setMenuDdExpanded] = useState(false);
	const inactiveLink = "nav__link";
	const activeLink = "nav__link nav__link--active";

	const inactiveMenuDdLink = "menu__dd-link js-menu__link";
	const activeMenuDdLink = "menu__dd-link js-menu__link menu__link--active";

	function handleMenu() {
		setIsMenuActive((prev) => !prev);
	}

	const handleMenuDd = () => {
		setMenuDdExpanded((prev) => !prev);
	};

	const handleMenuOnLinkClick = () => {
		setIsMenuActive(false);
		setMenuDdExpanded(false);
	};

	return (
		<header className="header">
			<Container>
				<div className="header-top">
					<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					<a href={`tel:${TEL}`}>{TEL}</a>
				</div>
				<div className="header-bottom">
					<Link className="header-bottom__logo" href="/">
						<img src="/logo/tooth.png" alt="" />
						<span>Natadent</span>
					</Link>
					<nav className="nav">
						<Link
							className={pathname === "/" ? activeLink : inactiveLink}
							href="/"
						>
							{t("home_title")}
						</Link>
						<Link
							className={pathname === "/cenik" ? activeLink : inactiveLink}
							href="/cenik"
						>
							{t("price_list_title")}
						</Link>
						<Link
							className={
								pathname === "/galerie-usmevu" ? activeLink : inactiveLink
							}
							href="/galerie-usmevu"
						>
							{t("smile_gallery_title")}
						</Link>
						<Link
							className={
								pathname === "/nase-klinika" ? activeLink : inactiveLink
							}
							href="/nase-klinika"
						>
							Naše klinika
						</Link>
						{/* <div className="nav__dd-wrapper">
							<button
								onClick={handleMenuDd}
								type="button"
								className="nav__dd-btn"
							>
								<span>{t("about_us_title")}</span>
								<span className="nav__dd-btn-icon"></span>
							</button>
							<div className="nav__dd">
								<Link
									className={
										pathname === "/galerie-usmevu" ? activeLink : inactiveLink
									}
									href="/galerie-usmevu"
								>
									{t("smile_gallery_title")}
								</Link>
								<Link
									className={
										pathname === "/nase-klinika" ? activeLink : inactiveLink
									}
									href="/nase-klinika"
								>
									Naše klinika
								</Link>
							</div>
						</div> */}
						{/* <div className="nav__dd-wrapper">
							<div className="nav__dd-btn">
								<span>{t("services_title")}</span>
								<span className="nav__dd-btn-icon"></span>
							</div>
							<div className="nav__dd"></div>
						</div> */}
						<div>
							<Link
								className={
									pathname === "/ordinacni-hodiny" ? activeLink : inactiveLink
								}
								href="/ordinacni-hodiny"
							>
								Ordinační hodiny
							</Link>
						</div>
						<div>
							<Link
								className={pathname === "/kontakty" ? activeLink : inactiveLink}
								href="/kontakty"
							>
								{t("contacts_title")}
							</Link>
						</div>
					</nav>
					<LngSelect />
					{/* menu-btn */}
					<button
						className="burger-btn__wrapper"
						onClick={handleMenu}
						aria-label={isMenuActive ? t("closeMenu") : t("openMenu")}
					>
						<span>menu</span>
						<span
							className={
								isMenuActive ? "burger-btn burger-btn--active" : "burger-btn"
							}
						>
							<span
								className={
									isMenuActive
										? "burger-btn__center-line burger-btn__center-line--active"
										: "burger-btn__center-line"
								}
							></span>
						</span>
					</button>
				</div>
				<div className={isMenuActive ? "menu menu--active" : "menu"}>
					<nav className="menu__nav">
						<ul className="menu-list">
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/" ? "menu-nav__link--active" : ""}`}
									href="/"
								>
									<span>{t("home_title")}</span>
								</Link>
							</li>
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/cenik" ? "menu-nav__link--active" : ""}`}
									href="/cenik"
								>
									{t("price_list_title")}
								</Link>
							</li>
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/galerie-usmevu" ? "menu-nav__link--active" : ""}`}
									href="/galerie-usmevu"
								>
									{t("smile_gallery_title")}
								</Link>
							</li>
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/nase-klinika" ? "menu-nav__link--active" : ""}`}
									href="/nase-klinika"
								>
									Naše klinika
								</Link>
							</li>
							{/* <li className="menu-item">
								<button
									onClick={handleMenuDd}
									type="button"
									className="menu-dd__btn"
								>
									<span className="menu__nav-btn-txt">
										{t("about_us_title")}
									</span>
									<span className="menu__nav-btn-icon"></span>
								</button>
								<div
									className={`menu-dd__wrapper ${menuDdExpanded ? "menu-dd__wrapper--expanded" : ""}`}
								>
									<div className="menu-dd">
										<Link
											onClick={handleMenuOnLinkClick}
											className={
												pathname === "/nase-klinika"
													? activeMenuDdLink
													: inactiveMenuDdLink
											}
											href="/nase-klinika"
										>
											Naše klinika
										</Link>
									</div>
								</div>
							</li> */}
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/ordinacni-hodiny" ? "menu-nav__link--active" : ""}`}
									href="/ordinacni-hodiny"
								>
									<span>Ordinační hodiny</span>
								</Link>
							</li>
							<li className="menu-item">
								<Link
									onClick={() => setIsMenuActive(false)}
									className={`menu-nav__link ${pathname === "/kontakty" ? "menu-nav__link--active" : ""}`}
									href="/kontakty"
								>
									<span>{t("contacts_title")}</span>
								</Link>
							</li>
						</ul>
						<div style={{ padding: "0 15px 15px" }}>
							<a
								onClick={() => setIsMenuActive(false)}
								className="link-btn"
								href="https://natadent.xdent.cz/wizard/clinic-selection"
								target="_blank"
							>
								<span>Objednat online</span>
								<span>
									<ArrowRightIcon />
								</span>
							</a>
						</div>
					</nav>
				</div>
			</Container>
		</header>
	);
};

export default Header;
